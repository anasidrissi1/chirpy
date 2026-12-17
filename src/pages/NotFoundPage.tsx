import { Link } from "react-router";
import { Header } from "../components/Header";
import { Layout } from "../components/Layout";

export function NotFoundPage() {
  return (
    <Layout header={<Header />}>
      <div className="feed-empty">
        <p className="feed-empty__title">Page introuvable</p>
        <p>
          <Link to="/feed">Retour au fil</Link>
        </p>
      </div>
    </Layout>
  );
}
