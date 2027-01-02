import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';

import type { IconsType } from 'src/components/common/common.icons.map';
import axiosClient from 'src/config/config.axios';

type BlogItem = {
  id: string;
  name: string;
  category: string;
  url: string;
  icon: IconsType;
  content: string;
};

type BlogListResponse = {
  items: BlogItem[];
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
};

type BlogForm = {
  name: string;
  category: string;
  url: string;
  content: string;
  icon: string;
};

type UseBlogAPIProps = {
  slug?: string;
  edit?: boolean;
};

const pageSize = 8;
const searchDelay = 500;
const minSearchLength = 3;
const cacheTime = 10 * 60 * 1000;

const getPostSlug = (url: string) => url.split('/').filter(Boolean).pop() ?? url;

const emptyResponse: BlogListResponse = {
  items: [],
  page: 1,
  pageSize,
  total: 0,
  totalPages: 0,
};

const mockPosts: BlogItem[] = Array.from({ length: pageSize }, (_, index) => ({
  id: `mock-${index}`,
  name: 'blog_title_placeholder',
  category: 'blog_category_placeholder',
  url: '#',
  icon: 'notebook',
  content: '',
}));

export const useBlogAPI = (props: UseBlogAPIProps = {}) => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const isEdit = Boolean(props.edit);
  const isPost = 'slug' in props || isEdit;
  const { slug } = props;

  const mockPost: BlogItem = {
    id: 'mock-post',
    name: 'blog_title_placeholder',
    category: 'blog_category_placeholder',
    url: '#',
    icon: 'notebook',
    content: t('blog_content_placeholder'),
  };

  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);
  const [debouncedQuery, setDebouncedQuery] = useState<string | null>(null);

  useEffect(() => {
    const timeout = setTimeout(() => setDebouncedQuery(query), searchDelay);
    return () => clearTimeout(timeout);
  }, [query]);

  const trimmedQuery = (debouncedQuery ?? '').trim();
  const search = trimmedQuery.length >= minSearchLength ? trimmedQuery : '';
  const listReady = !isPost && debouncedQuery === query;

  const listQuery = useQuery<BlogListResponse>({
    queryKey: ['blog', 'list', { search, page, pageSize }],
    queryFn: () =>
      axiosClient
        .get<BlogListResponse>('/blog', {
          params: { search, page, pageSize },
        })
        .then(response => response.data),
    enabled: listReady,
    staleTime: cacheTime,
    placeholderData: keepPreviousData,
  });

  const postQuery = useQuery<BlogItem | null>({
    queryKey: ['blog', 'post', slug],
    queryFn: async () => {
      if (!slug) return null;

      const listResponse = await axiosClient.get<BlogListResponse>('/blog', {
        params: { search: slug, pageSize: 100 },
      });
      const match = listResponse.data.items.find(item => item.url.split('/').pop() === slug);
      if (!match) return null;

      const postResponse = await axiosClient.get<BlogItem>(`/blog/${match.id}`);
      return postResponse.data;
    },
    enabled: isPost && !!slug,
    staleTime: isEdit ? 0 : cacheTime,
  });

  const mutation = useMutation<BlogItem, unknown, { values: BlogForm; key: string }>({
    mutationFn: ({ values, key }) => {
      const config = { headers: { 'x-pass-key': key } };

      if (slug) {
        const postId = postQuery.data?.id;
        if (!postId) throw new Error(t('blog_edit_load_error'));

        return axiosClient
          .put<BlogItem>(`/blog/${postId}`, values, config)
          .then(response => response.data);
      }

      return axiosClient
        .post<BlogItem>('/blog', values, config)
        .then(response => response.data);
    },
    onSuccess: post => {
      const postSlug = getPostSlug(post.url) || post.id;
      queryClient.setQueryData(['blog', 'post', postSlug], post);
      queryClient.invalidateQueries({ queryKey: ['blog', 'list'] });
      queryClient.invalidateQueries({ queryKey: ['blog', 'post'] });

      if (!slug || postSlug !== slug) {
        navigate(`/blog/edit/${postSlug}`, { replace: Boolean(slug) });
      }
    },
  });

  const deleteMutation = useMutation<unknown, unknown, { id: string; key: string }>({
    mutationFn: ({ id, key }) =>
      axiosClient
        .delete(`/blog/${id}`, { headers: { 'x-pass-key': key } })
        .then(response => response.data),
    onSuccess: () => {
      queryClient.removeQueries({ queryKey: ['blog', 'post', slug] });
      queryClient.invalidateQueries({ queryKey: ['blog', 'list'] });
      navigate('/blog');
    },
  });

  const listLoading =
    !isPost && (debouncedQuery === null || listQuery.isPending || listQuery.isFetching);
  const postLoading = isPost && !!slug && (postQuery.isPending || postQuery.isFetching);
  const loading = isPost ? postLoading : listLoading;
  const data = listQuery.data ?? emptyResponse;
  const post = postLoading
    ? isEdit
      ? (postQuery.data ?? null)
      : mockPost
    : (postQuery.data ?? null);

  const handleSearch = (value: string) => {
    setQuery(value);
    setPage(1);
  };

  const handlePageChange = (value: number) => {
    setPage(value);
  };

  return {
    query,
    page,
    data,
    posts: listLoading ? mockPosts : data.items,
    post,
    loading,
    handleSearch,
    setPage: handlePageChange,
    mutation,
    deleteMutation,
  };
};

export default useBlogAPI;
