'use client';

import { useState } from 'react';
import { addMinutes } from 'date-fns';

export function SchedulerPicker({ onChange }: { onChange: (d: Date) => void }) {
  const [dt, setDt] = useState(addMinutes(new Date(), 30));
  
  return (
    <div className="flex items-center gap-3">
      <input
        type="datetime-local"
        value={new Date(dt.getTime()-dt.getTimezoneOffset()*60000).toISOString().slice(0,16)}
        onChange={(e) => {
          const d = new Date(e.target.value);
          setDt(d);
          onChange(d);
        }}
        className="border rounded-xl px-3 py-2 bg-white/80"
      />
      <button
        onClick={() => { const d = addMinutes(new Date(), 60); setDt(d); onChange(d); }}
        className="rounded-xl px-3 py-2 border hover:-translate-y-0.5 active:scale-95 transition"
      >
        +1 hr
      </button>
    </div>
  );
}
