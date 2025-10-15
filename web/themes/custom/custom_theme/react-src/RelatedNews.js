import React, { useState, useEffect } from 'react';

const RelatedNews = () => {
  const [news, setNews] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const handleDataLoaded = (event) => {
      const { detail: data } = event;
      setIsLoading(false);
      if (data && data.related_drupal_content) {
        setNews(data.related_drupal_content);
        setError(null);
      } else {
        setNews([]);
      }
    };

    const handleFetchError = (event) => {
        setIsLoading(false);
        setError(event.detail.error);
        setNews([]);
    };

    document.addEventListener('financialDataLoaded', handleDataLoaded);
    document.addEventListener('financialDataError', handleFetchError);

    return () => {
      document.removeEventListener('financialDataLoaded', handleDataLoaded);
      document.removeEventListener('financialDataError', handleFetchError);
    };
  }, []);

  if (isLoading) {
    return <div>Aguardando dados do gráfico...</div>;
  }

  if (error) {
    return <div style={{ color: 'red' }}>Não foi possível carregar notícias: {error}</div>;
  }

  if (news.length === 0) {
    return <div>Nenhuma notícia relacionada encontrada.</div>;
  }

  return (
    <div>
      <h4>Notícias Relacionadas</h4>
      <ul>
        {news.map((item, index) => (
          <li key={index}>
            <a href={item.url}>
              {item.title}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default RelatedNews;
