//import hook useState dan useEffect from react
import { useState, useEffect } from "react";

//import react router dom
import { Link } from "react-router-dom";

//import component Bootstrap React
import { Card, Container, Row, Col, Button, Table } from "react-bootstrap";

//import axios
import axios from "axios";

function PostIndex() {
  //define state
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  //useEffect hook
  useEffect(() => {
    //panggil method "fetchData"
    fectData();
  }, []);

  //function "fetchData"
  const fectData = async () => {
    setLoading(true);
    try {
      //fetching
      const response = await axios.get("http://localhost:3000/api/posts");
      //get response data
      const data = await response.data.data;

      //assign response data to state "posts"
      setPosts(data);
    } catch (error) {
      console.error("Error fetching posts:", error);
    } finally {
      setLoading(false);
    }
  };

  //function "deletePost"
  const deletePost = async (id) => {
    if (window.confirm("Apakah Anda yakin ingin menghapus post ini?")) {
      try {
        //sending
        await axios.delete(`http://localhost:3000/api/posts/${id}`);
        //panggil function "fetchData"
        fectData();
      } catch (error) {
        console.error("Error deleting post:", error);
        alert("Gagal menghapus post!");
      }
    }
  };

  return (
    <Container className="mt-3">
      <Row>
        <Col md="{12}">
          <Card className="border-0 rounded shadow-sm">
            <Card.Body>
              <Button
                as={Link}
                to="/posts/create"
                variant="success"
                className="mb-3"
              >
                TAMBAH POST
              </Button>
              <Table striped bordered hover className="mb-1">
                <thead>
                  <tr>
                    <th>NO.</th>
                    <th>TITLE</th>
                    <th>CONTENT</th>
                    <th>AKSI</th>
                  </tr>
                </thead>
                <tbody>
                  {loading ? (
                    <tr>
                      <td colSpan="4" className="text-center">
                        Loading data...
                      </td>
                    </tr>
                  ) : posts.length > 0 ? (
                    posts.map((post, index) => (
                      <tr key={post.id}>
                        <td>{index + 1}</td>
                        <td>{post.title}</td>
                        <td>{post.content}</td>
                        <td className="text-center">
                          <Button
                            as={Link}
                            to={`/posts/edit/${post.id}`}
                            variant="primary"
                            size="sm"
                            className="me-2"
                          >
                            EDIT
                          </Button>
                          <Button
                            onClick={() => deletePost(post.id)}
                            variant="danger"
                            size="sm"
                          >
                            DELETE
                          </Button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="4" className="text-center">
                        Tidak ada data post.
                      </td>
                    </tr>
                  )}
                </tbody>
              </Table>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}

export default PostIndex;
