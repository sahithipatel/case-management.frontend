const OWNERS = [
  'Alex Admin',
  'John Doe',
  'Mary Smith',
  'Raj Patel',
  'Sara Lee',
  'Tom Brown',
  'Nina Patel',
  'Chris Evans',
  'Priya Nair',
  'David Kim',
]

const ASSIGNEES = [
  'Emma Wilson',
  'Liam Johnson',
  'Olivia Davis',
  'Noah Martinez',
  'Ava Garcia',
  'Ethan Rodriguez',
  'Sophia Lopez',
  'Mason Clark',
  'Isabella Lewis',
  'Lucas Walker',
]

const PRIORITIES = ['Low', 'Medium', 'High']

function randomItem(arr) {
  return arr[Math.floor(Math.random() * arr.length)]
}

function addDays(date, days) {
  const result = new Date(date)
  result.setDate(result.getDate() + days)
  return result
}

function generateCases(count) {
  const today = new Date()
  const cases = []
  for (let i = 1; i <= count; i++) {
    const submissionDate = addDays(today, -Math.floor(Math.random() * 120) - 1)
    const dueDate = addDays(submissionDate, 10 + Math.floor(Math.random() * 65))
    cases.push({
      id: `CASE-${1000 + i}`,
      owner: randomItem(OWNERS),
      assignee: randomItem(ASSIGNEES),
      submissionDate,
      dueDate,
      priority: randomItem(PRIORITIES),
      flagged: Math.random() < 0.18,
      comments: [],
      approval: 'pending',
      status: 'open',
    })
  }
  return cases
}

export const CASES = generateCases(100)

export function pendingDays(dueDate) {
  const oneDay = 24 * 60 * 60 * 1000
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const due = new Date(dueDate)
  due.setHours(0, 0, 0, 0)
  return Math.round((due - today) / oneDay)
}
