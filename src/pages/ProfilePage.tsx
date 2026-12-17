import { useParams } from "react-router";
import { Avatar } from "../components/Avatar";
import { Feed } from "../components/Feed";
import { Header } from "../components/Header";
import { Layout } from "../components/Layout";
import { useAuth } from "../context/AuthContext";
import { usePosts } from "../hooks/usePosts";
import "./ProfilePage.css";

export function ProfilePage() {
  const { username = "" } = useParams();
  const { user: me } = useAuth();
  // Même query ["posts"] que le fil : un post créé là-bas apparaît ici sans recharger.
  const { data: posts = [], isPending, error } = usePosts();

  // Valeurs dérivées : rien n'est stocké dans un état.
  const userPosts = posts.filter((p) => p.author.username === username);
  const likesReceived = userPosts.reduce((sum, p) => sum + p.likes, 0);
  // Le backend ne cherche pas par nom : on lit l'auteur sur ses posts
  // (ou le contexte, si c'est mon profil et que je n'ai encore rien posté).
  const profile = userPosts[0]?.author ?? (me?.username === username ? me : null);

  let content;
  if (isPending) {
    content = <p className="feed-status">Chargement…</p>;
  } else if (error) {
    content = (
      <p className="feed-status feed-status--error" role="alert">
        Erreur : {error.message}
      </p>
    );
  } else {
    content = <Feed posts={userPosts} currentUserId={me?.id} />;
  }

  return (
    <Layout header={<Header />}>
      <section className="profile">
        {profile && <Avatar user={profile} size={72} />}
        <div className="profile__meta">
          {profile && <h2 className="profile__name">{profile.displayName}</h2>}
          <p className="profile__handle">@{username}</p>
          {profile?.bio && <p className="profile__bio">{profile.bio}</p>}
          <p className="profile__stats">
            <span>
              <strong>{userPosts.length}</strong> {userPosts.length > 1 ? "posts" : "post"}
            </span>
            <span>
              <strong>{likesReceived}</strong> {likesReceived > 1 ? "likes reçus" : "like reçu"}
            </span>
          </p>
        </div>
      </section>
      {content}
    </Layout>
  );
}
