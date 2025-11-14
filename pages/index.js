import { Heart } from "lucide-react";
import { useEffect, useState } from "react";
import useSWR from "swr";

// not used, only for illustration
function useMySWR(url) {
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function startFetching() {
      setIsLoading(true);

      try {
        const response = await fetch(url);
        const freshData = await response.json();

        setData(freshData);
        setError(null);
      } catch (error) {
        console.error(error);
        setData(null);
        setError(error);
      } finally {
        setIsLoading(false);
      }
    }

    startFetching();
  }, [url]);

  return { data, isLoading, error };
}

export default function HomePage() {
  const [id, setId] = useState(0);
  // const [likedJokes, setLikedJokes] = useState([0]);

  // function handleLikeJoke() {
  //   setLikedJokes([...likedJokes, joke.id]);
  // }

  // function handleDisLikeJoke() {
  //   setLikedJokes(likedJokes.filter((jokeId) => jokeId !== joke.id));
  // }

  // function isLiked(id) {
  //   return likedJokes.includes(id);
  // }

  const [localJokesData, setLocalJokesData] = useState([
    {
      id: 0,
      isLiked: true,
    },
  ]);

  console.log(localJokesData);

  function handleLikeJoke() {
    const localData = localJokesData.find((data) => data.id === joke.id);

    if (localData) {
      setLocalJokesData(
        localJokesData.map((data) =>
          data.id === joke.id ? { ...data, isLiked: true } : data
        )
      );
    } else {
      setLocalJokesData([...localJokesData, { id: joke.id, isLiked: true }]);
    }
  }

  function handleDislikeJoke() {
    const localData = localJokesData.find((data) => data.id === joke.id);
    if (localData) {
      setLocalJokesData(
        localJokesData.map((data) =>
          data.id === joke.id ? { ...data, isLiked: false } : data
        )
      );
    } else {
      setLocalJokesData([...localJokesData, { id: joke.id, isLiked: false }]);
    }
  }

  function isLiked(id) {
    const localData = localJokesData.find((data) => data.id === id);
    console.log(localData);

    if (!localData) {
      return false;
    }

    return localData.isLiked;
  }

  const {
    data: joke,
    isLoading,
    error,
  } = useSWR(`https://example-apis.vercel.app/api/bad-jokes/${id}`);

  function handlePrevJoke() {
    setId(joke.prevId);
  }

  function handleNextJoke() {
    setId(joke.nextId);
  }

  if (error) {
    return <h1>{error.message}</h1>;
  }

  if (!joke || isLoading) {
    return <h1>Loading...</h1>;
  }

  const isJokeLiked = isLiked(joke.id);
  console.log(isJokeLiked);

  return (
    <>
      <small>ID: {id}</small>
      <h1>{joke.joke}</h1>
      <div>
        <button type="button" onClick={handlePrevJoke}>
          ← Prev Joke
        </button>
        <button
          onClick={() => {
            if (isJokeLiked) {
              handleDislikeJoke();
            } else {
              handleLikeJoke();
            }
          }}
        >
          <Heart fill={isJokeLiked ? "red" : "none"} />
        </button>
        <button type="button" onClick={handleNextJoke}>
          Next Joke →
        </button>
      </div>
    </>
  );
}
