import { Component } from "react"
import Libri from "../assets/books (1)/fantasy.json"
import { Container, Row, Col, Card } from "react-bootstrap"

class AllTheBooks extends Component {
  render() {
    return (
      <Container>
        <Row className="g-5">
          {Libri.map((titoli) => (
            <Col sm={12} md={4} lg={3}>
              <Card
                key={titoli.asin}
                className="mb-3 mt-3 w-100 h-100 bg-warning"
                variant="top"
              >
                <Card.Img src={titoli.img} alt={titoli.title} />
                <Card.Body className="d-flex flex-column text-center ">
                  <Card.Title>{titoli.title}</Card.Title>
                  <Card.Text className="mt-auto text-center">
                    {titoli.category} {titoli.price}€
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    )
  }
}
export default AllTheBooks
