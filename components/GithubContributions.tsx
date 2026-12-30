type ContributionDay = {
    level: 0 | 1 | 2 | 3 | 4;
};

const LEVEL_COLORS = [
    'bg-white/5', // 0 - no activity
    'bg-blue-700', // 1
    'bg-blue-600', // 2
    'bg-blue-500', // 3
    'bg-blue-400 shadow-[0_0_6px_theme(colors.blue.400)]', // 4 - most active
];

const WEEKS = 52;
const DAYS_PER_WEEK = 7;
// The grid ends at the close of December, so the last 9 columns are Nov and Dec.
const BUSY_WEEKS = 9;

// Deterministic pseudo-random generator so the layout is stable across renders.
function seededRandom(seed: number) {
    const x = Math.sin(seed) * 10000;
    return x - Math.floor(x);
}

function generateDummyContributions(): ContributionDay[] {
    const days: ContributionDay[] = [];
    const totalDays = WEEKS * DAYS_PER_WEEK;

    for (let i = 0; i < totalDays; i++) {
        const roll = seededRandom(i + 1);

        // Moderately active, with a much busier November and December.
        const isBusy = i >= totalDays - BUSY_WEEKS * DAYS_PER_WEEK;
        const [none, low, medium, high] = isBusy
            ? [0.08, 0.22, 0.46, 0.74]
            : [0.57, 0.78, 0.91, 0.97];

        let level: ContributionDay['level'];
        if (roll < none) level = 0;
        else if (roll < low) level = 1;
        else if (roll < medium) level = 2;
        else if (roll < high) level = 3;
        else level = 4;

        days.push({ level });
    }

    return days;
}

function groupByWeek(days: ContributionDay[]) {
    const weeks: ContributionDay[][] = [];
    for (let i = 0; i < days.length; i += DAYS_PER_WEEK) {
        weeks.push(days.slice(i, i + DAYS_PER_WEEK));
    }
    return weeks;
}

const GithubContributions = () => {
    const weeks = groupByWeek(generateDummyContributions());

    return (
        <div className="container mb-14">
            <p className="text-center text-sm text-muted-foreground mb-4">
                My GitHub activity
            </p>
            <div className="flex justify-center overflow-x-auto">
                <div className="flex gap-1">
                    {weeks.map((week, weekIndex) => (
                        <div key={weekIndex} className="flex flex-col gap-1">
                            {week.map((day, dayIndex) => (
                                <div
                                    key={`${weekIndex}-${dayIndex}`}
                                    className={`w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-sm ${LEVEL_COLORS[day.level]}`}
                                />
                            ))}
                        </div>
                    ))}
                </div>
            </div>
            <div className="flex items-center justify-center gap-1.5 mt-4 text-xs text-muted-foreground">
                <span>Less</span>
                {LEVEL_COLORS.map((color, i) => (
                    <div key={i} className={`w-2.5 h-2.5 rounded-sm ${color}`} />
                ))}
                <span>More</span>
            </div>
        </div>
    );
};

export default GithubContributions;
