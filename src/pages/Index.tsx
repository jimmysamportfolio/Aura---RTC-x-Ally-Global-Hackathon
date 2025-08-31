import React from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import ProjectPortal from '@/components/ProjectPortal';

const Index = () => {
  const { t } = useLanguage();

  return (
    <ProjectPortal 
      projectName={t('project.name')}
      userName={t('user.name')}
    />
  );
};

export default Index;
