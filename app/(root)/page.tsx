import HeroHeader from "../components/shared/HeroHeader";

async function Home({
  searchParams,
}: {
  searchParams: { [key: string]: string | undefined };
}) {

  return (
    <>
      <HeroHeader />
    </>
  );
}

export default Home;
