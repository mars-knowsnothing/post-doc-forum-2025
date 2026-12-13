import {setRequestLocale} from 'next-intl/server';
import {meetingDateLabel} from '@/lib/forum';
import {programme, type ProgrammeDay, type ProgrammeItem} from '@/lib/programme';

export const metadata = {title: 'Programme'};

function ScheduleRow({item}: {item: ProgrammeItem}) {
  return (
    <tr data-kind={item.kind}>
      <td className="schedule-time">{item.time}</td>
      <td className="schedule-description" colSpan={item.presenter ? 1 : 2}>
        <div className="schedule-presentation">
          {item.code && <span className="schedule-code">{item.code}</span>}
          <span className="schedule-title">{item.title}</span>
        </div>
      </td>
      {item.presenter && <td className="schedule-presenter">{item.presenter}</td>}
    </tr>
  );
}

function DaySchedule({day}: {day: ProgrammeDay}) {
  const heading = day.id + '-heading';
  return (
    <section className="schedule-day" id={day.id} aria-labelledby={heading}>
      <p className="schedule-print-heading">AstroConnect 2026 · Beijing Joint Astrophysics Postdoc Forum</p>
      <header className="schedule-day-heading">
        <h2 id={heading}><time dateTime={day.date}>{day.label}</time></h2>
        <p>{day.venue}</p>
      </header>
      <table className="schedule-table" aria-labelledby={heading}>
        <thead>
          <tr>
            <th scope="col">Time</th>
            <th scope="col">Session or presentation</th>
            <th scope="col">Presenter</th>
          </tr>
        </thead>
        {day.blocks.map(block => (
          <tbody key={block.items[0].time}>
            {block.heading && (
              <tr className="schedule-session">
                <th colSpan={3} scope="rowgroup">{block.heading}</th>
              </tr>
            )}
            {block.items.map(item => <ScheduleRow key={item.time} item={item}/>)}
          </tbody>
        ))}
      </table>
      <a className="schedule-return text-link" href="#programme">Back to programme dates</a>
    </section>
  );
}

export default async function Program({params}: {params: Promise<{locale: string}>}) {
  const {locale} = await params;
  setRequestLocale(locale);
  return (
    <div className="container programme-page" id="programme">
      <header className="programme-header">
        <div>
          <h1>Programme</h1>
          <p>{meetingDateLabel} · All times are in Beijing time (UTC+8).</p>
        </div>
        <a className="button secondary" href="/AstroConnect2026_Final_Program.pdf" download>
          Download programme (PDF)
        </a>
      </header>
      <nav className="programme-days" aria-label="Jump to a day">
        <a href="#day-1">14 Dec · Peking University</a>
        <a href="#day-2">15 Dec · Tsinghua University</a>
      </nav>
      {programme.map(day => <DaySchedule key={day.id} day={day}/>)}
    </div>
  );
}
