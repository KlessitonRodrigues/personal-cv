import { useQuery } from '@tanstack/react-query';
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
import { Column } from 'src/components/common/styled/styled.flex';
import {
  FormActionButton,
  FormFeedback,
  FormField,
  FormInput,
  FormPreview,
  FormTextArea,
} from 'src/components/common/styled/styled.form';
import axiosClient from 'src/config/config.axios';
import { blogCategories } from 'src/constants/constants.blog.categories';
import { type BlogForm, type BlogListResponse, useBlogMutation } from 'src/hooks/hook.use.blog.api';

type BlogResponse = BlogForm & {
  id: string;
  createdAt: string;
  updatedAt: string;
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

  const postQuery = useQuery<BlogResponse | null>({
    queryKey: ['blog', 'post', slug],
    queryFn: async () => {
      if (!slug) return null;

      const listResponse = await axiosClient.get<BlogListResponse>('/blog', {
        params: { search: slug, pageSize: 100 },
      });
      const match = listResponse.data.items.find(item => item.url.split('/').pop() === slug);
      if (!match) return null;

      const postResponse = await axiosClient.get<BlogResponse>(`/blog/${match.id}`);
      return postResponse.data;
    },
    enabled: isEdit,
    staleTime: 0,
  });

  useEffect(() => {
    if (!isEdit) {
      setForm(emptyForm);
      return;
    }

    if (!postQuery.data) return;

    setForm({
      name: postQuery.data.name,
      category: postQuery.data.category,
      url: postQuery.data.url,
      content: postQuery.data.content,
      icon: postQuery.data.icon,
    });
  }, [isEdit, postQuery.data]);

  const mutation = useBlogMutation({
    isEdit,
    postId: postQuery.data?.id,
    slug,
    onSuccess: () => {
      setFeedback({ type: 'success', message: t('blog_edit_success') });
    },
    onError: error => {
      const apiMessage =
        axios.isAxiosError(error) && typeof error.response?.data?.message === 'string'
          ? error.response.data.message
          : '';

      setFeedback({
        type: 'error',
        message: apiMessage || t('blog_edit_error'),
      });
    },
  });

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
    mutation.mutate({ values: form, key });
  };

  const loading = isEdit && postQuery.isPending;
  const canSubmit =
    !loading &&
    (!isEdit || Boolean(postQuery.data?.id)) &&
    !mutation.isPending &&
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

        {(postQuery.isError || (isEdit && !loading && !postQuery.data)) && (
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
                disabled={loading}
                required
              />
            </FormField>

            <DropdownSelector
              title={t('blog_edit_category')}
              value={form.category}
              items={categoryOptions}
              onChange={item => setForm(current => ({ ...current, category: item.value }))}
              disabled={loading || mutation.isPending}
            />

            <FormField>
              {t('blog_edit_url')}
              <FormInput
                value={form.url}
                onChange={updateField('url')}
                placeholder={t('blog_edit_url_placeholder')}
                disabled={loading}
                required
              />
            </FormField>

            <DropdownSelector
              title={t('blog_edit_icon')}
              value={form.icon}
              items={iconOptions}
              onChange={item => setForm(current => ({ ...current, icon: item.value }))}
              disabled={loading || mutation.isPending}
            />

            <FormField>
              {t('blog_edit_content')}
              <FormTextArea
                value={form.content}
                onChange={updateField('content')}
                placeholder={t('blog_edit_content_placeholder')}
                disabled={loading}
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

            <FormActionButton type="submit" disabled={!canSubmit}>
              {mutation.isPending
                ? t('blog_edit_saving')
                : isEdit
                  ? t('blog_edit_save')
                  : t('blog_edit_create')}
            </FormActionButton>
          </Column>
        </form>
      </Card>
    </Section>
  );
};

export default BlogEdit;
