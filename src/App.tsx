import { ThemeProvider } from "./context/ThemeContext";
import { Cart } from "./components/Cart/Cart";
import "./styles/global.css";

function App() {
  return (
    <ThemeProvider>
      <main>
        <Cart />
      </main>
    </ThemeProvider>
  );
}

export default App;
