import { RotateCcw, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useSite } from '../context/SiteContext';

export function EditDetailsModal() {
  const {
    isEditorOpen,
    setIsEditorOpen,
    details,
    updateDetails,
    menuItems,
    updateMenuPrice,
    resetEditableData,
  } = useSite();
  const [activeTab, setActiveTab] = useState<'venue' | 'prices'>('venue');

  useEffect(() => {
    if (!isEditorOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsEditorOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isEditorOpen, setIsEditorOpen]);

  if (!isEditorOpen) return null;

  const inputClass =
    'mt-1 w-full rounded-md border border-cream-300 bg-cream-50 px-3 py-2 text-sm text-charcoal-900 placeholder:text-charcoal-700/60 focus:border-burgundy-700 focus:outline-none dark:border-charcoal-700 dark:bg-charcoal-950 dark:text-cream-100 dark:focus:border-gold-400';

  const labelClass = 'block text-xs font-medium text-charcoal-800 dark:text-cream-200';

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-charcoal-950/65 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="editor-drawer-title"
      onClick={() => setIsEditorOpen(false)}
    >
      <div
        className="flex h-full w-full max-w-lg flex-col bg-cream-100 shadow-2xl dark:bg-charcoal-900"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-cream-300 px-5 py-4 dark:border-charcoal-800">
          <div>
            <h2 id="editor-drawer-title" className="text-2xl font-semibold text-charcoal-900 dark:text-cream-50">
              Edit Venue Placeholders
            </h2>
            <p className="text-xs text-charcoal-700 dark:text-cream-300">
              Changes save in this browser (localStorage) for quick previewing.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setIsEditorOpen(false)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-cream-300 text-charcoal-800 hover:bg-cream-200 dark:border-charcoal-700 dark:text-cream-100 dark:hover:bg-charcoal-800"
            aria-label="Close editor"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Segmented tabs */}
        <div className="flex gap-1 border-b border-cream-300 px-5 py-3 dark:border-charcoal-800">
          <button
            type="button"
            onClick={() => setActiveTab('venue')}
            className={`rounded-md px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap ${
              activeTab === 'venue'
                ? 'bg-burgundy-800 text-cream-50 dark:bg-gold-500 dark:text-charcoal-950'
                : 'text-charcoal-700 hover:bg-cream-200 dark:text-cream-300 dark:hover:bg-charcoal-800'
            }`}
          >
            Contact, Hours &amp; Owner
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('prices')}
            className={`rounded-md px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap ${
              activeTab === 'prices'
                ? 'bg-burgundy-800 text-cream-50 dark:bg-gold-500 dark:text-charcoal-950'
                : 'text-charcoal-700 hover:bg-cream-200 dark:text-cream-300 dark:hover:bg-charcoal-800'
            }`}
          >
            Menu Prices (₹)
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-5">
          {activeTab === 'venue' ? (
            <div className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className={labelClass} htmlFor="ed-phone-display">
                    Phone Display
                  </label>
                  <input
                    id="ed-phone-display"
                    type="text"
                    value={details.phoneDisplay}
                    onChange={(e) =>
                      updateDetails({
                        phoneDisplay: e.target.value,
                        phoneHref: e.target.value.replace(/[^\d+]/g, ''),
                      })
                    }
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass} htmlFor="ed-whatsapp">
                    WhatsApp Number (digits w/ country code)
                  </label>
                  <input
                    id="ed-whatsapp"
                    type="text"
                    value={details.whatsappNumber}
                    onChange={(e) => updateDetails({ whatsappNumber: e.target.value })}
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className={labelClass} htmlFor="ed-hours-primary">
                    Restaurant Hours
                  </label>
                  <input
                    id="ed-hours-primary"
                    type="text"
                    value={details.hoursPrimary}
                    onChange={(e) => updateDetails({ hoursPrimary: e.target.value })}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass} htmlFor="ed-hours-bar">
                    Bar Lounge Hours
                  </label>
                  <input
                    id="ed-hours-bar"
                    type="text"
                    value={details.hoursBar}
                    onChange={(e) => updateDetails({ hoursBar: e.target.value })}
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className={labelClass} htmlFor="ed-rating-score">
                    Rating Score
                  </label>
                  <input
                    id="ed-rating-score"
                    type="text"
                    value={details.ratingScore}
                    onChange={(e) => updateDetails({ ratingScore: e.target.value })}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass} htmlFor="ed-rating-count">
                    Review Count Text
                  </label>
                  <input
                    id="ed-rating-count"
                    type="text"
                    value={details.ratingCount}
                    onChange={(e) => updateDetails({ ratingCount: e.target.value })}
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label className={labelClass} htmlFor="ed-address-1">
                  Street Address / Landmark
                </label>
                <input
                  id="ed-address-1"
                  type="text"
                  value={details.addressLine1}
                  onChange={(e) => updateDetails({ addressLine1: e.target.value })}
                  className={inputClass}
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className={labelClass} htmlFor="ed-owner-name">
                    Owner Name
                  </label>
                  <input
                    id="ed-owner-name"
                    type="text"
                    value={details.ownerName}
                    onChange={(e) => updateDetails({ ownerName: e.target.value })}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass} htmlFor="ed-owner-role">
                    Owner Title / Role
                  </label>
                  <input
                    id="ed-owner-role"
                    type="text"
                    value={details.ownerRole}
                    onChange={(e) => updateDetails({ ownerRole: e.target.value })}
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label className={labelClass} htmlFor="ed-owner-greeting">
                  Owner Welcome Message
                </label>
                <textarea
                  id="ed-owner-greeting"
                  rows={3}
                  value={details.ownerGreeting}
                  onChange={(e) => updateDetails({ ownerGreeting: e.target.value })}
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass} htmlFor="ed-responsible">
                  Responsible Service Notice
                </label>
                <textarea
                  id="ed-responsible"
                  rows={3}
                  value={details.responsibleServiceNotice}
                  onChange={(e) => updateDetails({ responsibleServiceNotice: e.target.value })}
                  className={inputClass}
                />
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              <p className="text-xs text-charcoal-700 dark:text-cream-300">
                Adjust sample prices in Indian Rupees (₹). All changes update instantly on the Menu page.
              </p>
              <div className="divide-y divide-cream-300 dark:divide-charcoal-800">
                {menuItems.map((item) => (
                  <div key={item.id} className="flex items-center justify-between gap-4 py-2.5">
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-charcoal-900 dark:text-cream-100">
                        {item.name}
                      </p>
                      <p className="text-xs text-charcoal-700 capitalize dark:text-cream-400">
                        {item.category.replace('-', ' ')}
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <span className="text-sm text-charcoal-700 dark:text-cream-300">₹</span>
                      <input
                        type="number"
                        min={0}
                        step={5}
                        aria-label={`Price for ${item.name}`}
                        value={item.price}
                        onChange={(e) => updateMenuPrice(item.id, Number(e.target.value))}
                        className="w-24 rounded-md border border-cream-300 bg-cream-50 px-2.5 py-1.5 text-right text-sm tabular-nums text-charcoal-900 focus:border-burgundy-700 focus:outline-none dark:border-charcoal-700 dark:bg-charcoal-950 dark:text-cream-100 dark:focus:border-gold-400"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-cream-300 px-5 py-4 dark:border-charcoal-800">
          <button
            type="button"
            onClick={resetEditableData}
            className="inline-flex h-10 items-center gap-1.5 rounded-md border border-cream-400 px-3.5 text-xs font-medium text-charcoal-800 hover:bg-cream-200 dark:border-charcoal-700 dark:text-cream-200 dark:hover:bg-charcoal-800"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Reset Defaults</span>
          </button>
          <button
            type="button"
            onClick={() => setIsEditorOpen(false)}
            className="inline-flex h-10 items-center rounded-md bg-burgundy-800 px-5 text-xs font-medium text-cream-50 hover:bg-burgundy-700 dark:bg-gold-500 dark:text-charcoal-950 dark:hover:bg-gold-400"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
