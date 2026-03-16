// src/pages/MainComponent.js (Hoặc StorePage.js)
import React, { useContext } from 'react';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import { FoodContext } from '../context/FoodContext';

const MainComponent = () => {
    const { state, buyFood } = useContext(FoodContext);
    const { foods, loading, error } = state;

    if (loading) return <div className="text-center mt-5">Đang tải dữ liệu...</div>;
    if (error) return <div className="alert alert-danger">{error}</div>;

    return (
        <Container className="py-5">
            <h2 className="mb-5 text-center fw-bold">DANH SÁCH SẢN PHẨM</h2>
            <Row className="g-4">
                {foods.map((product) => (
                    <Col lg={4} md={6} key={product.id}>
                        <Card className="h-100 shadow-sm border-0">
                            <div className="position-relative overflow-hidden">
                                <Card.Img
                                    variant="top"
                                    src={product.img}
                                    alt={product.name}
                                    style={{ height: '250px', objectFit: 'cover' }}
                                />
                            </div>
                            <Card.Body className="d-flex flex-column">
                                <Card.Title className="h5 fw-bold">{product.name}</Card.Title>
                                <Card.Text className="text-muted mb-1">Loại: {product.category}</Card.Text>
                                <Card.Text className="text-primary fw-bold fs-5">
                                    {product.price.toLocaleString('vi-VN')} VND
                                </Card.Text>
                                <Card.Text>
                                    Kho: <span className={`fw-bold ${product.stock < 5 ? 'text-danger' : 'text-success'}`}>
                                        {product.stock}
                                    </span>
                                </Card.Text>
                                <Button
                                    variant={product.stock > 0 ? "primary" : "secondary"}
                                    className="mt-auto w-100 py-2 fw-bold"
                                    onClick={() => buyFood(product.id)}
                                    disabled={product.stock <= 0}
                                >
                                    {product.stock > 0 ? 'MUA NGAY' : 'HẾT HÀNG'}
                                </Button>
                            </Card.Body>
                        </Card>
                    </Col>
                ))}
            </Row>
        </Container>
    );
};

export default MainComponent;