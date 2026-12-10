import { createFileRoute } from '@tanstack/react-router';
import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { PageShell } from '@/components/academy/PageShell';
import { CourseCatalogSection } from '@/components/home/CourseCatalogSection';
import { CourseSearchAndFiltersSection } from '@/components/home/CourseSearchAndFiltersSection';
import { pageHead } from '@/lib/metadata';
import { academyQuery, prefetchAcademy } from '@/lib/public-academy-query';
import { CourseCardsLoading, ProgressivePublicData, PublicPagePending } from '@/components/academy/PublicLoading';
export const Route=createFileRoute('/courses')({loader:({context})=>{prefetchAcademy(context.queryClient);},pendingComponent:PublicPagePending,pendingMs:0,head:()=>pageHead('သင်တန်းအားလုံး','AI Marketing၊ AI Content Creation နှင့် အခြားမှတ်တမ်းတင်ထားသော သင်တန်းများ။','/courses'),component:CoursesPage});
function CoursesPage(){const [query,setQuery]=useState('');const [filter,setFilter]=useState('All courses');const {data}=useQuery(academyQuery);const categories=[...new Set(data?.courses.map(course=>course.category).filter(Boolean)??[])];return <PageShell><h1 className="text-3xl font-semibold">သင်တန်းအားလုံး</h1><div className="my-6"><CourseSearchAndFiltersSection query={query} onQueryChange={setQuery} selectedFilter={filter} onFilterChange={setFilter} categories={categories}/></div><ProgressivePublicData fallback={<CourseCardsLoading />}><CourseCatalogSection query={query} selectedFilter={filter} onReset={()=>{setQuery('');setFilter('All courses');}}/></ProgressivePublicData></PageShell>;}
