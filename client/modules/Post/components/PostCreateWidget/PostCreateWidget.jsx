import React, { Component } from 'react';
import { useIntl, FormattedMessage } from 'react-intl';

// Import Style
import styles from './PostCreateWidget.module.css';

export class PostCreateWidget extends Component {
  nameRef = React.createRef();
  titleRef = React.createRef();
  contentRef = React.createRef();

  addPost = () => {
    const nameRef = this.nameRef.current;
    const titleRef = this.titleRef.current;
    const contentRef = this.contentRef.current;
    if (nameRef.value && titleRef.value && contentRef.value) {
      this.props.addPost(nameRef.value, titleRef.value, contentRef.value);
      nameRef.value = titleRef.value = contentRef.value = '';
    }
  };

  render() {
    const cls = `${styles.form} ${(this.props.showAddPost ? styles.appear : '')}`;
    return (
      <div className={cls}>
        <div className={styles['form-content']}>
          <h2 className={styles['form-title']}><FormattedMessage id="createNewPost" /></h2>
          <input placeholder={this.props.intl.messages.authorName} className={styles['form-field']} ref={this.nameRef} />
          <input placeholder={this.props.intl.messages.postTitle} className={styles['form-field']} ref={this.titleRef} />
          <textarea placeholder={this.props.intl.messages.postContent} className={styles['form-field']} ref={this.contentRef} />
          <a className={styles['post-submit-button']} href="#" onClick={this.addPost}><FormattedMessage id="submit" /></a>
        </div>
      </div>
    );
  }
}

export default function PostCreateWidgetWithIntl(props) {
  return <PostCreateWidget {...props} intl={useIntl()} />;
}
