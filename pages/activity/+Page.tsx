import { useState, useMemo } from 'react';
import { useData } from 'vike-react/useData';
import type { Data, MegabyteDoc, ByteDoc, DailyPhotoDoc } from './+data';
import { PageHeading } from '@/components/PageHeading';
import { MegabyteItem, ByteItem, DailyPhotoItem } from '@/components/timeline';

type TimelineItem = 
  | { id: string; date: string; type: 'megabyte'; data: MegabyteDoc }
  | { id: string; date: string; type: 'byte'; data: ByteDoc }
  | { id: string; date: string; type: 'photo'; data: DailyPhotoDoc };

const TYPE_FILTERS = [
  { value: 'all', label: 'Everything' },
  { value: 'megabyte', label: 'Megabytes' },
  { value: 'byte', label: 'Bytes' },
  { value: 'photo', label: 'Photos' },
] as const;

const countOf = (items: unknown[] | null | undefined, name: string) =>
  `${items?.length ?? 0} ${name}${items?.length === 1 ? '' : 's'}`;

export default function ActivityPage() {
  const { megabytes, bytes, dailyPhotos, selectedYear: initialYear } = useData<Data>();
  const [selectedYear, setSelectedYear] = useState<number | 'all'>(initialYear || 'all');
  const [selectedType, setSelectedType] = useState<'all' | 'megabyte' | 'byte' | 'photo'>('all');

  // Navigate to update URL when year changes
  const handleYearChange = (year: number | 'all') => {
    setSelectedYear(year);
    const newUrl = year === 'all' ? '/activity' : `/activity?year=${year}`;
    window.history.pushState({}, '', newUrl);
  };

  // Combine all items into a single timeline
  const allItems: TimelineItem[] = useMemo(() => {
    const items: TimelineItem[] = [];

    // Add megabytes
    if (megabytes && Array.isArray(megabytes)) {
      megabytes.forEach((megabyte) => {
        items.push({
          id: `megabyte-${megabyte.id}`,
          date: megabyte.date,
          type: 'megabyte',
          data: megabyte,
        });
      });
    }

    // Add bytes
    if (bytes && Array.isArray(bytes)) {
      bytes.forEach((byte) => {
        items.push({
          id: `byte-${byte.id}`,
          date: byte.date,
          type: 'byte',
          data: byte,
        });
      });
    }

    // Add daily photos
    if (dailyPhotos && Array.isArray(dailyPhotos)) {
      dailyPhotos.forEach((photo) => {
        items.push({
          id: `photo-${photo.id}`,
          date: photo.date,
          type: 'photo',
          data: photo,
        });
      });
    }

    // Sort by date descending (newest first)
    return items.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }, [megabytes, bytes, dailyPhotos]);

  // Get unique years from all items
  const availableYears = useMemo(() => {
    const years = new Set<number>();
    allItems.forEach((item) => {
      years.add(new Date(item.date).getFullYear());
    });
    return Array.from(years).sort((a, b) => b - a);
  }, [allItems]);

  // Filter items by selected year
  const filteredItems = useMemo(() => {
    let items = allItems;
    
    // Filter by year
    if (selectedYear !== 'all') {
      items = items.filter((item) => {
        return new Date(item.date).getFullYear() === selectedYear;
      });
    }
    
    // Filter by type
    if (selectedType !== 'all') {
      items = items.filter((item) => item.type === selectedType);
    }
    
    return items;
  }, [allItems, selectedYear, selectedType]);

  // Group filtered items by month
  const itemsByMonth = useMemo(() => {
    const groups: { [key: string]: TimelineItem[] } = {};
    
    filteredItems.forEach((item) => {
      const date = new Date(item.date);
      const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
      if (!groups[monthKey]) {
        groups[monthKey] = [];
      }
      groups[monthKey].push(item);
    });
    
    // Sort month keys descending
    return Object.keys(groups)
      .sort((a, b) => b.localeCompare(a))
      .map(key => ({
        key,
        label: new Date(`${key}-01`).toLocaleDateString('en-GB', { 
          timeZone: 'UTC',
          month: 'long', 
          year: 'numeric' 
        }),
        items: groups[key],
      }));
  }, [filteredItems]);

  return (
    <>
      <PageHeading
        smallPrint={
          <>
            {allItems.length} posts
            <br />
            {countOf(megabytes, 'megabyte')}, {countOf(bytes, 'byte')}, {countOf(dailyPhotos, 'photo')}
          </>
        }
      >
        Activity
      </PageHeading>

      <div className="page-width flex flex-wrap gap-x-10 gap-y-2 pb-8 md:pb-12">
        <div role="group" aria-label="Filter by type" className="flex flex-wrap">
          {TYPE_FILTERS.map(({ value, label }) => (
            <button
              key={value}
              onClick={() => setSelectedType(value)}
              aria-pressed={selectedType === value}
              className="menu-block"
            >
              {label}
            </button>
          ))}
        </div>
        {availableYears.length > 1 && (
          <div role="group" aria-label="Filter by year" className="flex flex-wrap">
            {(['all', ...availableYears] as const).map((year) => (
              <button
                key={year}
                onClick={() => handleYearChange(year)}
                aria-pressed={selectedYear === year}
                className="menu-block"
              >
                {year === 'all' ? 'All years' : year}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="paper">
        <div className="page-width pt-10 pb-16 md:pt-14 md:pb-24">
          {itemsByMonth.map((monthGroup) => (
            <section key={monthGroup.key} className="mt-16 first:mt-0">
              <h2 className="mb-6 text-xl font-semibold">{monthGroup.label}</h2>
              {monthGroup.items.map((item) => {
                if (item.type === 'megabyte') return <MegabyteItem key={item.id} {...item.data} />;
                if (item.type === 'byte') return <ByteItem key={item.id} {...item.data} />;
                return item.data.photo ? (
                  <DailyPhotoItem key={item.id} {...item.data} photo={item.data.photo} />
                ) : null;
              })}
            </section>
          ))}

          {filteredItems.length === 0 && (
            <p className="text-lg">Nothing here yet for that choice.</p>
          )}
        </div>
      </div>
    </>
  );
}
