import { UiButton, useTheme } from "net-ui-5";

const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <div>
      <UiButton onClick={toggleTheme}>Тема: {theme}</UiButton>
    </div>
  );
};

export default ThemeToggle;
