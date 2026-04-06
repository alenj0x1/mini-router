import { createRouter } from "./router";

var posts = createRouter({
  "/:postId": (params) => {
    params.postId;
  },
  ":postId/comments/:commentId": (params) => {
    params.commentId;
    params.postId;
  },
});
