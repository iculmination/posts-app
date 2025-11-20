interface Post {
  id: string;
  title: string;
  content: string;
}

interface PostRequest extends Omit<Post, "id"> {}

export const usePost = () => {
  const route = useRoute();
  const id = route.params.id;

  const posts = useState<Post[]>("posts", () => []);
  const post = useState<Post>("post", () => ({
    id: "",
    title: "",
    content: "",
  }));

  const getPosts = async () => {
    const response = await useFetch("http://localhost:3001/posts", {
      key: "posts",
    });
    posts.value = response.data.value as Post[];
    return posts;
  };

  const getPost = async () => {
    const response = await useFetch(`http://localhost:3001/posts/${id}`);
    post.value = response.data.value as Post;
    return post;
  };

  const storePost = (post: PostRequest) => {
    $fetch("http://localhost:3001/posts", {
      method: "POST",
      body: post,
    });

    Object.assign(post, { title: "", content: "" });
  };

  const updatePost = (postData: PostRequest) => {
    $fetch(`http://localhost:3001/posts/${id}`, {
      method: "PATCH",
      body: postData,
    });
  };

  const deletePost = async (id: Post["id"]) => {
    await $fetch(`http://localhost:3001/posts/${id}`, {
      method: "DELETE",
    });

    posts.value = posts.value.filter((post) => post.id !== id);
  };

  return {
    getPosts,
    getPost,
    storePost,
    updatePost,
    deletePost,
  };
};
