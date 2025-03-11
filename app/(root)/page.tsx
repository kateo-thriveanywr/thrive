import { currentUser } from "@clerk/nextjs";
import { redirect } from "next/navigation";
import HeroHeader from "../components/shared/HeroHeader";
import Searchbar from "../components/shared/Searchbar";
import PricingFeature from "../components/shared/PricingFeature";
import SignupSteps from "../components/shared/SignupSteps";
// import ThreadCard from "../components/cards/ThreadCard";
// import Pagination from "../components/shared/Pagination";

// import { fetchPosts } from "../lib/actions/thread.actions";
// import { getUserById } from "../../lib/actions/user.actions";

async function Home({
  searchParams,
}: {
  searchParams: { [key: string]: string | undefined };
}) {
  const user = await currentUser();
  // if (!user) return null;

  // const userInfo = await getUserById(user.id);
  // if (!userInfo?.onboarded) redirect("/onboarding");

  // const result = await fetchPosts(
  //   searchParams.page ? +searchParams.page : 1,
  //   30
  // );

  return (
    <>
      <HeroHeader />
      <PricingFeature />
      <SignupSteps />
      {/* <Searchbar routeType="search" placeholder="Search for Providers" searchString={searchParams.q} resultCount={0} /> */}

      {/* <HowItWorks />
      <SpecialtySelect />
      <TopDoctors /> */}
      {/* <h1 className="head-text text-left">Home</h1> */}

      {/* <section className="mt-9 flex flex-col gap-10">
        {result.posts.length === 0 ? (
          <p className="no-result">No threads found</p>
        ) : (
          <>
            {result.posts.map((post) => (
              <ThreadCard
                key={post._id}
                id={post._id}
                currentUserId={user.id}
                parentId={post.parentId}
                content={post.text}
                author={post.author}
                community={post.community}
                createdAt={post.createdAt}
                comments={post.children}
              />
            ))}
          </>
        )}
      </section>

      <Pagination
        path="/"
        pageNumber={searchParams?.page ? +searchParams.page : 1}
        isNext={result.isNext}
      /> */}
    </>
  );
}

export default Home;
