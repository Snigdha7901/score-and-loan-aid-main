/**
 * Index.tsx — Default fallback page (unused in production routing).
 *
 * This page exists as a Lovable scaffold default. The actual landing page
 * is src/pages/Landing.tsx, served at route "/".
 *
 * This file can be safely removed once the project is fully set up.
 *
 * Route: Not actively routed (Landing.tsx handles "/")
 */
const Index = () => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background">
      <div className="text-center">
        <h1 className="mb-4 text-4xl font-bold">Welcome to Your Blank App</h1>
        <p className="text-xl text-muted-foreground">Start building your amazing project here!</p>
      </div>
    </div>
  );
};

export default Index;
