import {
  TodoType,
  usersTodo,
  TodoStatus,
  TodoStatusType,
} from "./providers/TodoList/types";

const baseNames = [
  "Fix login bug",
  "Design landing page",
  "Implement payment gateway",
  "Update user profile page",
  "Create onboarding flow",
  "Refactor authentication logic",
  "Set up CI/CD pipeline",
  "Optimize database queries",
  "Write unit tests",
  "Create admin dashboard",
  "Update API documentation",
  "Fix image upload issue",
  "Add forgot password feature",
  "Implement user roles",
  "Upgrade dependencies",
  "Research new tech stack",
  "Clean up codebase",
  "Improve accessibility",
  "Conduct usability testing",
  "Analyze user feedback",
  "Update mobile responsiveness",
  "Implement push notifications",
  "Add dark mode",
  "Improve search functionality",
  "Create monthly report feature",
  "Fix CSS issues",
  "Build settings page",
  "Add export to CSV feature",
  "Add loading spinners",
  "Fix pagination bug",
  "Add audit logs",
  "Create chatbot integration",
  "Fix 404 error page",
  "Set up monitoring tools",
  "Refactor Redux store",
  "Migrate to TypeScript",
  "Review pull requests",
  "Conduct code audit",
  "Add social login",
  "Fix performance bottlenecks",
  "Implement lazy loading",
  "Update error messages",
  "Clean up console logs",
  "Configure analytics",
  "Create FAQ section",
  "Redesign contact page",
  "Improve security headers",
  "Fix email validation",
  "Add password strength meter",
  "Enhance mobile UX",
];

const statuses = Object.keys(TodoStatus) as TodoStatusType[];

function randomDate(start: Date, end: Date) {
  return new Date(
    start.getTime() + Math.random() * (end.getTime() - start.getTime()),
  );
}

function createDescription(taskName: string) {
  return `${taskName} is a critical task aimed at improving one or more aspects of our product. The team will need to plan, develop, and test a full solution. This may involve cross-functional collaboration, user research, performance optimization, and a thorough QA process to ensure reliability.`;
}

function getRandomUsers() {
  const count = Math.floor(Math.random() * 3) + 1;
  return Array.from(
    new Set(
      Array.from(
        { length: count },
        () => usersTodo[Math.floor(Math.random() * usersTodo.length)].id,
      ),
    ),
  );
}

export function generateDetailedTodos(count = 50): TodoType[] {
  return Array.from({ length: count }, (_, i) => {
    const name =
      baseNames[i % baseNames.length] + (i >= baseNames.length ? ` ${i}` : "");
    const description = createDescription(name);
    const author = usersTodo[Math.floor(Math.random() * usersTodo.length)].name;
    const createdAt = randomDate(new Date(2023, 0, 1), new Date());
    const status = statuses[Math.floor(Math.random() * statuses.length)];
    const assignedUsers = getRandomUsers();

    return {
      id: `todo-${i + 1}`,
      name,
      description,
      author,
      createdAt,
      status,
      users: assignedUsers,
      history: [],
    };
  });
}
