const bands = [
    [90, 'A+', 'Excellent'],
    [80, 'A', 'Very Good'],
    [60, 'B+', 'Good'],
    [45, 'B', 'Satisfactory'],
    [30, 'C', 'Marginal'],
    [0, 'D', 'Disqualified'],
];

export function evaluateMarks(form, twoSemesters) {
    const first = [
        form.get('semOneTheoryMarks'),
        form.get('semOnePracticalMarks') ?? form.get('semOnePracticalMraks')
    ];

    const second = [form.get('semTwoTheoryMarks'), form.get('semTwoPracticalMarks')];
    
    if (!twoSemesters && second.some(value => value != null && value !== '')) {
        return { error: 'This course has only one semester.' };
    }

    const values = twoSemesters ? [...first, ...second] : first;
    if (!values.every(value => typeof value === 'string' && /^\d+$/.test(value.trim()) && Number(value) <= 100)) {
        return { error: 'Enter whole numbers from 0 to 100 for all required marks.' };
    }

    const marks = values.map(Number);
    const total = marks.reduce((sum, mark) => sum + mark, 0);
    const maximum = marks.length * 100;
    const percentage = total * 100 / maximum;
    const [, grade, performance] = bands.find(([minimum]) => percentage >= minimum);
    return {
        semOneTheoryMarks: marks[0],
        semOnePracticalMarks: marks[1],
        semTwoTheoryMarks: marks[2] ?? 0,
        semTwoPracticalMarks: marks[3] ?? 0,
        semesterCount: twoSemesters ? 2 : 1,
        grade,
        performance,
    };
}
