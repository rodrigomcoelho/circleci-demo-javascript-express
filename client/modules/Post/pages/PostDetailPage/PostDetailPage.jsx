import { connect } from 'react-redux';
import { useParams } from 'react-router';
import { FormattedMessage } from 'react-intl';

// Import Style
import styles from '../../components/PostListItem/PostListItem.module.css';

// Import Actions
import { fetchPost } from '../../PostActions';

import { routeParams } from '../../routeParams';

// Import Selectors
import { getPost } from '../../PostReducer';

export function PostDetailPage(props) {
  return (
    <div>
      <title>{`${props.post.title} - Blog App`}</title>
      <div className={`${styles['single-post']} ${styles['post-detail']}`}>
        <h3 className={styles['post-title']}>{props.post.title}</h3>
        <p className={styles['author-name']}><FormattedMessage id="by" /> {props.post.name}</p>
        <p className={styles['post-desc']}>{props.post.content}</p>
      </div>
    </div>
  );
}

// Retrieve data from store as props
function mapStateToProps(state, props) {
  return {
    post: getPost(state, props.params.cuid),
  };
}

const ConnectedPostDetailPage = connect(mapStateToProps)(PostDetailPage);

function PostDetailRoute() {
  const { slugCuid } = useParams();
  return <ConnectedPostDetailPage params={routeParams({ slugCuid })} />;
}

// Actions required to provide data for this component to render in sever side.
PostDetailRoute.need = [params => {
  return fetchPost(params.cuid);
}];

export default PostDetailRoute;
