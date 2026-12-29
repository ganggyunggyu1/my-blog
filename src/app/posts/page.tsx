import { getAllPosts } from '@/entities/post';
import { PostList } from '@/features/post-list';
export const metadata = { title: '글 | 강경규' };
const PostsPage = () => (
  <div className="wrap">
    <div className="head">
      <h1>글</h1>
      <p>만들면서 막힌 것과 알게 된 것을 적어 둬요.</p>
    </div>
    <PostList posts={getAllPosts()} />
  </div>
);
export default PostsPage;
