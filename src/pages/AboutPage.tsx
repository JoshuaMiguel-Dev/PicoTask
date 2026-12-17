import PixelCat, {
  CatSceneBackdrop,
  getSavedCatAccessories,
  getSavedCatBackground,
  getSavedCatVariant,
} from '../components/PixelCat';

export default function AboutPage() {
  const variant = getSavedCatVariant();
  const accessories = getSavedCatAccessories();
  const background = getSavedCatBackground();

  return (
    <div className="space-y-4">
      {/* Hero Banner */}
      <section className="pixel-card-peach p-4 flex flex-col sm:flex-row items-center gap-4">
        <div className="relative overflow-hidden bg-pico-cream border-2 border-pico-navy p-3 shrink-0 flex items-center justify-center">
          <CatSceneBackdrop bg={background} />
          <div className="relative z-10">
            <PixelCat
              mood="happy"
              size="md"
              isPetted
              variant={variant}
              accessories={accessories}
            />
          </div>
        </div>

        <div className="space-y-1.5 text-center sm:text-left">
          <span className="inline-block bg-pico-navy text-pico-cream px-2 py-0.5 font-heading text-[8px] uppercase">
            Student Desk Companion PWA
          </span>
          <h2 className="font-heading text-sm sm:text-base text-pico-navy">
            What is PicoTask?
          </h2>
          <p className="text-sm sm:text-base text-pico-navy leading-snug">
            <strong>PicoTask</strong> is an offline-first Progressive Web App designed
            to sit on your phone or desk while you study—combining deadline tracking,
            a monthly planner, a focus timer, a customizable streak cat,{' '}
            <strong>PicoHome</strong>, a budget log, and 8-bit break games in one console.
          </p>
        </div>
      </section>

      {/* Module Guide */}
      <section className="pixel-card p-4 space-y-3">
        <h3 className="font-heading text-xs uppercase text-pico-navy border-b-2 border-pico-navy pb-2">
          // How Each Feature Works
        </h3>

        <div className="space-y-2.5 text-sm sm:text-base">
          <div className="border-2 border-pico-navy bg-pico-cream p-3">
            <span className="bg-pico-red text-pico-cream border border-pico-navy px-1.5 py-0.5 font-heading text-[8px] uppercase mr-2">
              [Tasks]
            </span>
            <strong className="text-pico-navy">Deadline Ledger, Streak Pet &amp; Savers:</strong>
            <p className="text-pico-gray mt-1 text-sm">
              Log tasks with a date &amp; roller time picker sorted by urgency
              (Overdue, Due &lt;24h, Scheduled). Complete at least{' '}
              <strong>1 task a day</strong> to level up your cat, unlock weekly
              cosmetics, equip <strong>2 of 30+ outfits/hats</strong>, and pick from{' '}
              <strong>8 pixel backgrounds</strong> (Park, Beach, Snow, Sakura, Space &amp;
              more) in <strong>[Style]</strong>. Missed a day? Use one of your{' '}
              <strong>5 monthly Streak Savers</strong> to beat a 3-try Timing Bar
              rescue mini-game and bridge up to 3 missed days!
            </p>
          </div>

          <div className="border-2 border-pico-navy bg-pico-cream p-3">
            <span className="bg-pico-green text-pico-cream border border-pico-navy px-1.5 py-0.5 font-heading text-[8px] uppercase mr-2">
              [PicoHome]
            </span>
            <strong className="text-pico-navy">16-Bit Multi-Room Cat Sanctuary (Top-Right Icon):</strong>
            <p className="text-pico-gray mt-1 text-sm">
              Tap the house icon beside Settings to visit <strong>Living</strong>,{' '}
              <strong>Bedroom</strong>, and <strong>Garden</strong> rooms in warm 16-bit
              pixel art. Watch up to 4 cats (your Streak Cat, Mochi, Oreo &amp; Biscuit)
              walk, climb the cat tree, eat, and nap on furniture! Includes{' '}
              <strong>Day / Sunset / Night</strong> lighting, zoom &amp; pan up to{' '}
              <strong>250%</strong>, curated furniture decorating, Cozy &amp; Xmas
              presets, and <strong>3 Save Slots</strong>.
            </p>
          </div>

          <div className="border-2 border-pico-navy bg-pico-cream p-3">
            <span className="bg-pico-blue text-pico-navy border border-pico-navy px-1.5 py-0.5 font-heading text-[8px] uppercase mr-2">
              [Cal]
            </span>
            <strong className="text-pico-navy">Monthly Schedule Planner:</strong>
            <p className="text-pico-gray mt-1 text-sm">
              View your month with color-coded reminders and task indicators. Schedule
              one-time or repeating day reminders (
              <strong className="text-pico-navy">Daily</strong>,{' '}
              <strong className="text-pico-navy">Weekdays</strong>,{' '}
              <strong className="text-pico-navy">Weekly</strong>,{' '}
              <strong className="text-pico-navy">Monthly</strong>) with in-app banners,
              OS alerts, and optional <strong>Background Push</strong> in Settings.
            </p>
          </div>

          <div className="border-2 border-pico-navy bg-pico-cream p-3">
            <span className="bg-pico-orange text-pico-navy border border-pico-navy px-1.5 py-0.5 font-heading text-[8px] uppercase mr-2">
              [Clock]
            </span>
            <strong className="text-pico-navy">Split-Flap Clock &amp; Focus Timer:</strong>
            <p className="text-pico-gray mt-1 text-sm">
              Use it as a live desk clock or switch to <strong>Timer</strong> for
              Pomodoro blocks (<strong className="text-pico-navy">15m</strong>,{' '}
              <strong className="text-pico-navy">25m</strong>,{' '}
              <strong className="text-pico-navy">45m</strong>, or custom{' '}
              <strong className="text-pico-navy">HRS:MIN:SEC</strong>) with auto-save
              across reloads, 8-bit alarms, <strong>[Full Screen]</strong> desk mode,
              and desktop <strong>[Pop Out]</strong> floating Picture-in-Picture.
            </p>
          </div>

          <div className="border-2 border-pico-navy bg-pico-cream p-3">
            <span className="bg-pico-green text-pico-cream border border-pico-navy px-1.5 py-0.5 font-heading text-[8px] uppercase mr-2">
              [Cash]
            </span>
            <strong className="text-pico-navy">Budget &amp; Finance Tracker:</strong>
            <p className="text-pico-gray mt-1 text-sm">
              Track your allowance, part-time income, and daily expenses (
              <strong className="text-pico-navy">Food</strong>,{' '}
              <strong className="text-pico-navy">Transport</strong>,{' '}
              <strong className="text-pico-navy">School</strong>,{' '}
              <strong className="text-pico-navy">Tech</strong>,{' '}
              <strong className="text-pico-navy">Fun</strong>) with a monthly category
              chart and delete confirmations.
            </p>
          </div>

          <div className="border-2 border-pico-navy bg-pico-cream p-3">
            <span className="bg-pico-peach text-pico-navy border border-pico-navy px-1.5 py-0.5 font-heading text-[8px] uppercase mr-2">
              [Game]
            </span>
            <strong className="text-pico-navy">8-Bit Break Arcade:</strong>
            <p className="text-pico-gray mt-1 text-sm">
              Take a quick silent study break with <strong>Whack-a-Cat</strong> (avoid
              the Angry Bomb Cat), <strong>Cat Dash</strong> (outrun the Dog Cop with
              power-ups), <strong>Fish Catch</strong>, and <strong>Cat Tower</strong>{' '}
              (with its own Builder Cat styles &amp; gear).
            </p>
          </div>
        </div>
      </section>

      {/* Offline & Privacy Note */}
      <section className="pixel-card p-4 space-y-2">
        <h3 className="font-heading text-xs uppercase text-pico-navy border-b-2 border-pico-navy pb-2">
          // 100% Offline &amp; Private
        </h3>
        <p className="text-sm text-pico-gray leading-relaxed">
          All of your tasks, schedule reminders, focus sessions, cat customizations,
          Streak Savers, PicoHome saves, high scores, and budget entries are stored
          directly on your device using <strong>IndexedDB</strong> and a{' '}
          <strong>PWA Service Worker</strong>. No account login is required, and it
          works even in Airplane Mode.
        </p>
      </section>
    </div>
  );
}
