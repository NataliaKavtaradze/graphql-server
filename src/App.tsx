import { gql, useQuery } from "@apollo/client";

type Review = {
  rating: number;
  content: string;
};

type Author = {
  id: string;
  name: string;
  reviews: Review[];
};

const GET_AUTHORS = gql`
 query {
  getAuthors {
    id
    name
    verified
    reviews {
      id
      rating
      content
      game {
        title
      }
      author {
        name
      }
    }
  }
}
`;

function App() {
  const { data, loading, error } = useQuery(GET_AUTHORS);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error</p>;

  return (
     <div>
    {data.getAuthors.map((author: any) => (
      <div key={author.id}>
        <h2>{author.name}</h2>

        {author.reviews.map((review: any) => (
          <div key={review.id}>
            ⭐ {review.rating} - {review.content}
          </div>
        ))}
      </div>
    ))}
  </div>
   );
   console.log(data);
 }

 const { data, loading, error } = useQuery(GET_AUTHORS);

console.log("DATA:", data);
console.log("ERROR:", error);
console.log("LOADING:", loading);

export default App;