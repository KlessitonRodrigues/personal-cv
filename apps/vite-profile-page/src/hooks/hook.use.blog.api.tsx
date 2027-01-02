import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

import type { IconsType } from 'src/components/common/common.icons.map';
import axiosClient from 'src/config/config.axios';

export type BlogItem = {
  id: string;
  name: string;
  category: string;
  url: string;
  icon: IconsType;
  content: string;
};

export type BlogListResponse = {
  items: BlogItem[];
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
};

type UseBlogAPIProps = {
  slug?: string;
};

const pageSize = 10;
const searchDelay = 500;
const minSearchLength = 3;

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
  const isPost = 'slug' in props;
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
  const [data, setData] = useState<BlogListResponse>(emptyResponse);
  const [post, setPost] = useState<BlogItem | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (isPost) return;

    let active = true;
    const trimmedQuery = query.trim();
    const search = trimmedQuery.length >= minSearchLength ? trimmedQuery : '';

    const timeout = setTimeout(() => {
      setLoading(true);
      axiosClient
        .get<BlogListResponse>('/blog', {
          params: { search, page, pageSize },
        })
        .then(response => {
          if (active) setData(response.data);
        })
        .catch(() => {
          if (active) setData(emptyResponse);
        })
        .finally(() => {
          if (active) setLoading(false);
        });
    }, searchDelay);

    return () => {
      active = false;
      clearTimeout(timeout);
    };
  }, [isPost, query, page]);

  useEffect(() => {
    if (!isPost) return;

    let active = true;
    setLoading(true);
    setPost(null);

    if (!slug) {
      setLoading(false);
      return;
    }

    const loadPost = async () => {
      try {
        const listResponse = await axiosClient.get<BlogListResponse>('/blog', {
          params: { search: slug, pageSize: 100 },
        });
        const match = listResponse.data.items.find(item => item.url.split('/').pop() === slug);
        if (!match) return;

        const postResponse = await axiosClient.get<BlogItem>(`/blog/${match.id}`);
        if (active) setPost(postResponse.data);
      } catch {
        if (active) setPost(null);
      } finally {
        if (active) setLoading(false);
      }
    };

    loadPost();

    return () => {
      active = false;
    };
  }, [isPost, slug]);

  const handleSearch = (value: string) => {
    setQuery(value);
    setPage(1);
  };

  const handlePageChange = (value: number) => {
    setLoading(true);
    setPage(value);
  };

  return {
    query,
    page,
    data,
    posts: loading ? mockPosts : data.items,
    post: isPost && loading && slug ? mockPost : post,
    loading,
    handleSearch,
    setPage: handlePageChange,
  };
};

export default useBlogAPI;
