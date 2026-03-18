import Form from "./components/Form/Form";
import PaginationList from "./components/PaginationList/PaginationList";

function App() {
  return (
    <div className="relative min-h-screen w-full">
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_-10%,_oklch(0.65_0.2_270_/_0.12),_transparent)]" />

      <div className="relative flex flex-col px-6 py-12 items-center w-full gap-10 max-w-[720px] mx-auto">
        <Form />
        <PaginationList />
      </div>
    </div>
  );
}

export default App;
