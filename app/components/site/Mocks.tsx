import { LuAlertTriangle, LuCheck, LuArrowDown, LuFileText, LuSend } from 'react-icons/lu';

// Illustrations built from HTML/CSS with generic demo data only:
// no client names, locations, vendors or prices.

const mono = 'font-mono text-[11px] sm:text-xs';

/** Hero: a fragile sheet on the left, the reliable system on the right. */
export function BeforeAfter() {
  return (
    <div
      className="relative grid grid-cols-1 gap-2.5 text-left"
      aria-label="Illustration: a spreadsheet with an error and an order stuck on 'Sent?', next to an app showing the order delivered and acknowledged."
      role="img"
    >
      {/* Before: the sheet */}
      <div className="rounded-xl border shadow-sm overflow-hidden" style={{ background: 'var(--bg-card)', borderColor: 'var(--border)' }}>
        <div className="flex items-center justify-between px-3 py-2 border-b" style={{ borderColor: 'var(--border)', background: 'var(--bg-muted)' }}>
          <span className={mono} style={{ color: 'var(--text-muted)' }}>orders_location2 (copy).xlsx</span>
          <span className={`${mono} uppercase tracking-wider`} style={{ color: 'var(--text-faint)' }}>Before</span>
        </div>
        <table className={`w-full ${mono}`} style={{ color: 'var(--text-muted)' }}>
          <thead>
            <tr style={{ color: 'var(--text-faint)' }}>
              <th className="text-left font-normal px-3 py-1.5">Item</th>
              <th className="text-right font-normal px-2 py-1.5">Count</th>
              <th className="text-right font-normal px-2 py-1.5">Order</th>
              <th className="text-left font-normal px-3 py-1.5">Status</th>
            </tr>
          </thead>
          <tbody>
            {[
              ['Tomatoes', '4', '8', 'Sent'],
              ['Flour', '12', '#REF!', 'Sent?'],
              ['Napkins', '3', '9', 'Sent?'],
            ].map(([item, count, order, status]) => {
              const bad = order.startsWith('#');
              const unsure = status.endsWith('?');
              return (
                <tr key={item} className="border-t" style={{ borderColor: 'var(--border)' }}>
                  <td className="px-3 py-1.5">{item}</td>
                  <td className="px-2 py-1.5 text-right">{count}</td>
                  <td
                    className="px-2 py-1.5 text-right"
                    style={bad ? { background: 'rgba(220,38,38,0.12)', color: 'var(--danger)', fontWeight: 600 } : undefined}
                  >
                    {order}
                  </td>
                  <td className="px-3 py-1.5" style={unsure ? { color: 'var(--amber-text)' } : undefined}>
                    {status}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        <div className={`flex items-center gap-1.5 px-3 py-2 border-t ${mono}`} style={{ borderColor: 'var(--border)', color: 'var(--danger)' }}>
          <LuAlertTriangle aria-hidden="true" /> Vendor never got this order
        </div>
      </div>

      {/* Arrow */}
      <div className="flex justify-center" style={{ color: 'var(--amber-text)' }} aria-hidden="true">
        <LuArrowDown className="text-xl" />
      </div>

      {/* After: the app */}
      <div className="rounded-xl border-2 shadow-md overflow-hidden" style={{ background: 'var(--bg-card)', borderColor: 'var(--amber)' }}>
        <div className="flex items-center justify-between px-3 py-2 border-b" style={{ borderColor: 'var(--border)', background: 'var(--amber-light)' }}>
          <span className={`${mono} font-semibold`} style={{ color: 'var(--text)' }}>Purchase order #1042</span>
          <span className={`${mono} uppercase tracking-wider`} style={{ color: 'var(--amber-text)' }}>After</span>
        </div>
        <div className="px-3 py-3 space-y-2.5">
          <div className={`flex items-center justify-between ${mono}`} style={{ color: 'var(--text-muted)' }}>
            <span>Produce vendor · Location 2</span>
            <span className="inline-flex items-center gap-1" style={{ color: 'var(--text)' }}>
              <LuFileText aria-hidden="true" /> PDF
            </span>
          </div>
          <ol className={`space-y-1.5 ${mono}`}>
            {[
              ['Counted on phone', '6:02'],
              ['Order calculated', '6:02'],
              ['Sent to vendor', '6:03'],
              ['Acknowledged', '6:41'],
            ].map(([label, time]) => (
              <li key={label} className="flex items-center justify-between" style={{ color: 'var(--text)' }}>
                <span className="inline-flex items-center gap-2">
                  <span className="h-4 w-4 rounded-full flex items-center justify-center" style={{ background: '#059669', color: '#fff' }}>
                    <LuCheck className="text-[10px]" aria-hidden="true" />
                  </span>
                  {label}
                </span>
                <span style={{ color: 'var(--text-faint)' }}>{time}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}

/** Case study placeholder: the phone counting screen, with demo data. */
export function CountScreenMock() {
  const rows: [string, string, number, number][] = [
    ['Tomatoes', 'case', 2, 6],
    ['Flour', 'bag', 5, 8],
    ['Olive oil', 'jug', 1, 4],
    ['Napkins', 'case', 6, 6],
  ];
  return (
    <div className="w-[230px] sm:w-[250px] rounded-[2rem] border-[6px] shadow-xl overflow-hidden" style={{ borderColor: 'var(--text)', background: 'var(--bg-card)' }}>
      <div className="px-4 pt-4 pb-3 border-b" style={{ borderColor: 'var(--border)' }}>
        <p className={`${mono} uppercase tracking-wider`} style={{ color: 'var(--text-faint)' }}>Stock count</p>
        <p className="text-sm font-semibold mt-0.5" style={{ color: 'var(--text)' }}>Location 2 · Back of house</p>
      </div>
      <ul className="px-4 py-2">
        {rows.map(([item, unit, count, par]) => (
          <li key={item} className={`flex items-center justify-between py-2 border-b last:border-0 ${mono}`} style={{ borderColor: 'var(--border)' }}>
            <span style={{ color: 'var(--text)' }}>
              {item}
              <span className="block" style={{ color: 'var(--text-faint)' }}>par {par} {unit}</span>
            </span>
            <span className="h-7 w-10 rounded-md border flex items-center justify-center font-semibold" style={{ borderColor: 'var(--border)', color: 'var(--text)', background: 'var(--bg-muted)' }}>
              {count}
            </span>
          </li>
        ))}
      </ul>
      <div className="px-4 pb-4">
        <div className="w-full rounded-lg py-2 text-xs font-semibold flex items-center justify-center gap-1.5" style={{ background: 'var(--amber)', color: 'var(--on-amber)' }}>
          <LuSend aria-hidden="true" /> Send 3 orders
        </div>
      </div>
    </div>
  );
}
