'use client';

import ContentSection from '@/components/layout/ContentSection';
import ProgramGrid from '@/components/content/ProgramGrid';
import FeedState from '@/components/content/FeedState';
import { useFilteredFeed } from '@/lib/useFilteredFeed';
import type { ProgramType } from '@/lib/types';

const SECTION_TITLES: Record<ProgramType, string> = {
  series: 'Popular Series',
  movie: 'Popular Movies',
};

interface FilteredFeedPageProps {
  programType: ProgramType;
}

export default function FilteredFeedPage({ programType }: FilteredFeedPageProps) {
  const { entries, error, isLoading, mutate } = useFilteredFeed(programType);
  const title = SECTION_TITLES[programType];

  return (
    <ContentSection title={title}>
      {isLoading && <FeedState status="loading" />}
      {error && (
        <FeedState status="error" error={error} onRetry={() => mutate()} />
      )}
      {!isLoading && !error && entries !== undefined && entries.length === 0 && (
        <FeedState status="empty" />
      )}
      {!isLoading && !error && entries !== undefined && entries.length > 0 && (
        <ProgramGrid entries={entries} />
      )}
    </ContentSection>
  );
}
