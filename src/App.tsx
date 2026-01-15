import { Match } from "effect";

export const App = () => {
  const x = [5, 4];
  const y = false as boolean;

  return (
    <div>
      <h1>Hello world</h1>
      {x.map((value) => (
        <p>{value}</p>
      ))}
      {Match.value(y).pipe(
        Match.when(true, () => <div>Test</div>),
        Match.when(false, () => <div>Test</div>),
        Match.exhaustive
      )}
    </div>
  );
};
