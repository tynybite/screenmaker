'use client';

import dynamic from 'next/dynamic';

const EditorSection = dynamic(() => import('@/components/EditorSection'), { 
  ssr: false,
  loading: () => <div className="h-[800px] bg-slate-950" /> 
});

export default function LazyEditorSection() {
  return <EditorSection />;
}
