import axios from 'axios';
import { ChangeEvent, FormEvent, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useParams } from 'react-router-dom';

import MarkdownView from 'src/components/blog/blog.markdown';
import Breadcrumb from 'src/components/common/common.breadcrumb';
import { type IconsType, iconMap } from 'src/components/common/common.icons.map';
import DropdownSelector from 'src/components/common/common.selectors.dropdown';
import Text from 'src/components/common/common.text';
import { Card, Section } from 'src/components/common/styled/styled.containers';
import { Hr } from 'src/components/common/styled/styled.divisors';
import { Column, Row } from 'src/components/common/styled/styled.flex';
import {
  FormActionButton,
  FormDeleteButton,
  FormFeedback,
  FormField,
  FormInput,
  FormPreview,
  FormTextArea,
} from 'src/components/common/styled/styled.form';
import { blogCategories } from 'src/constants/constants.blog.categories';
import { useBlogAPI } from 'src/hooks/hook.use.blog.api';

type BlogForm = {
  name: string;
  category: string;
  url: string;
  content: string;
  icon: string;
};

type Feedback = {
  type: 'success' | 'error';
  message: string;
};

const emptyForm: BlogForm = {
  name: '',
  category: blogCategories[0],
  url: '',
  content: '',
  icon: 'notebook',
};

const iconOptions = (Object.keys(iconMap) as IconsType[]).map(icon => ({
  value: icon,
  label: icon,
}));

const getErrorMessage = (error: unknown, fallback: string) => {
  const apiMessage =
    axios.isAxiosError(error) && typeof error.response?.data?.message === 'string'
      ? error.response.data.message
      : '';

  return apiMessage || fallback;
};

const BlogEdit = () => {
  const { t } = useTranslation();
  const { slug } = useParams();
  const isEdit = Boolean(slug);

  const [form, setForm] = useState<BlogForm>(emptyForm);
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const categoryOptions = blogCategories.map(category => ({
    value: category,
    label: t(category),
  }));

  const { post, loading, mutation, deleteMutation } = useBlogAPI({ slug, edit: true });

  useEffect(() => {
    if (!isEdit) {
      setForm(emptyForm);
      return;
    }

    if (!post) return;

    setForm({
      name: post.name,
      category: post.category,
      url: post.url,
      content: post.content,
      icon: post.icon,
    });
  }, [isEdit, post]);

  const updateField =
    (field: keyof BlogForm) => (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const value = event.target.value;
      setForm(current => ({ ...current, [field]: value }));
    };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const key = window.prompt(t('blog_edit_pass_key_prompt'))?.trim();
    if (!key) return;

    setFeedback(null);
    mutation.mutate(
      { values: form, key },
      {
        onSuccess: () => {
          setFeedback({ type: 'success', message: t('blog_edit_success') });
        },
        onError: error => {
          setFeedback({
            type: 'error',
            message: getErrorMessage(error, t('blog_edit_error')),
          });
        },
      },
    );
  };

  const handleDelete = () => {
    if (!post?.id) return;
    if (!window.confirm(t('blog_edit_delete_confirm'))) return;

    const key = window.prompt(t('blog_edit_delete_pass_key_prompt'))?.trim();
    if (!key) return;

    setFeedback(null);
    deleteMutation.mutate(
      { id: post.id, key },
      {
        onError: error => {
          setFeedback({
            type: 'error',
            message: getErrorMessage(error, t('blog_edit_delete_error')),
          });
        },
      },
    );
  };

  const busy = mutation.isPending || deleteMutation.isPending;
  const canSubmit =
    !loading &&
    (!isEdit || Boolean(post?.id)) &&
    !busy &&
    Boolean(form.name.trim()) &&
    Boolean(form.category.trim()) &&
    Boolean(form.url.trim()) &&
    Boolean(form.content.trim()) &&
    Boolean(form.icon.trim());

  return (
    <Section>
      <Card>
        <Breadcrumb
          items={[
            { label: t('sidebar_link_blog'), to: '/blog' },
            {
              label: isEdit ? t('blog_edit_edit_title') : t('blog_edit_create_title'),
            },
          ]}
        />
        <Column left gap={1}>
          <Text tag="h3">{isEdit ? t('blog_edit_edit_title') : t('blog_edit_create_title')}</Text>
          <Hr />
        </Column>

        {isEdit && !loading && !post && (
          <FormFeedback $error>{t('blog_edit_load_error')}</FormFeedback>
        )}

        <form onSubmit={handleSubmit}>
          <Column left gap={4} data-loading={loading ? 'true' : 'false'}>
            <FormField>
              {t('blog_edit_name')}
              <FormInput
                value={form.name}
                onChange={updateField('name')}
                placeholder={t('blog_edit_name_placeholder')}
                disabled={loading || busy}
                required
              />
            </FormField>

            <DropdownSelector
              title={t('blog_edit_category')}
              value={form.category}
              items={categoryOptions}
              onChange={item => setForm(current => ({ ...current, category: item.value }))}
              disabled={loading || busy}
            />

            <FormField>
              {t('blog_edit_url')}
              <FormInput
                value={form.url}
                onChange={updateField('url')}
                placeholder={t('blog_edit_url_placeholder')}
                disabled={loading || busy}
                required
              />
            </FormField>

            <DropdownSelector
              title={t('blog_edit_icon')}
              value={form.icon}
              items={iconOptions}
              onChange={item => setForm(current => ({ ...current, icon: item.value }))}
              disabled={loading || busy}
            />

            <FormField>
              {t('blog_edit_content')}
              <FormTextArea
                value={form.content}
                onChange={updateField('content')}
                placeholder={t('blog_edit_content_placeholder')}
                disabled={loading || busy}
                required
              />
            </FormField>

            <Column left gap={2}>
              <Text tag="p">{t('blog_edit_preview')}</Text>
              <FormPreview>
                {form.content ? (
                  <MarkdownView markdown={form.content} />
                ) : (
                  <Text tag="p">{t('blog_edit_preview_empty')}</Text>
                )}
              </FormPreview>
            </Column>

            {feedback && (
              <FormFeedback $error={feedback.type === 'error'}>{feedback.message}</FormFeedback>
            )}

            <Row left gap={3} wrap>
              <FormActionButton type="submit" disabled={!canSubmit}>
                {mutation.isPending
                  ? t('blog_edit_saving')
                  : isEdit
                    ? t('blog_edit_save')
                    : t('blog_edit_create')}
              </FormActionButton>

              {isEdit && (
                <FormDeleteButton
                  type="button"
                  onClick={handleDelete}
                  disabled={loading || busy || !post?.id}
                >
                  {deleteMutation.isPending ? t('blog_edit_deleting') : t('blog_edit_delete')}
                </FormDeleteButton>
              )}
            </Row>
          </Column>
        </form>
      </Card>
    </Section>
  );
};

export default BlogEdit;
