import { Route, Switch, NavLink } from "react-router-dom";
import SingleArticle from "../SingleArticle";
import { useDispatch, useSelector } from "react-redux";
import { loadArticles } from "../../store/articleReducer";
import { useEffect } from "react";

const ArticleList = () => {
  const dispatch = useDispatch();
  const articles = useSelector((state) => state.articleState.entries);

  useEffect(() => {
    dispatch(loadArticles());
  }, []);

  return (
    <div>
      <h1>Article List</h1>
      <ol>
        {articles.map((art) => (
          <li key={art.id}>
            <NavLink to={`article/${art.id}`}>{art.title}</NavLink>
          </li>
        ))}
      </ol>

      <Switch>
        <Route path="/article/:id">
          <SingleArticle />
        </Route>
      </Switch>
    </div>
  );
};

export default ArticleList;
