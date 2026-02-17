import { Card } from "react-bootstrap";
import type { Result } from "./interfaccia/news";

type ArticleProps = {
  article: Result;
};

const SignleArticle = ({ article }: ArticleProps) => {
  return (
    <Card className="mb-3">
      <Card.Img src={article.image_url} />
      <Card.Body>
        <Card.Title>{article.news_site}</Card.Title>
        <Card.Title>{article.title}</Card.Title>
        <Card.Text>{article.summary}</Card.Text>
        <Card.Link href={article.url}>Dai uno sguardo...</Card.Link>
      </Card.Body>
    </Card>
  );
};

export default SignleArticle;
