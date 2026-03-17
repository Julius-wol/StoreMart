import React from 'react';
import { Card, Button, Badge } from 'react-bootstrap';
import PropTypes from 'prop-types';

const ProductCard = ({ product, onBuy }) => {
    // 5. Badge cho Stock: Xác định màu sắc dựa trên số lượng
    const getStockBadge = (stock) => {
        if (stock === 0) return <Badge bg="secondary">Hết hàng</Badge>;
        if (stock < 5) return <Badge bg="danger">Sắp hết hàng ({stock})</Badge>;
        if (stock < 10) return <Badge bg="warning" text="dark">Còn ít ({stock})</Badge>;
        return <Badge bg="success">Còn hàng ({stock})</Badge>;
    };

    return (
        <Card className="h-100 shadow-sm border-0 product-card-hover">
            <Card.Img variant="top" src={product.img} style={{ height: '200px', objectFit: 'cover' }} />
            <Card.Body className="d-flex flex-column">
                <div className="d-flex justify-content-between align-items-start mb-2">
                    <Card.Title className="h6 fw-bold mb-0">{product.name}</Card.Title>
                    {getStockBadge(product.stock)}
                </div>
                <Card.Text className="text-muted small mb-1">{product.category}</Card.Text>
                {/* 6. Format Tiền tệ */}
                <Card.Text className="fw-bold text-primary fs-5">
                    {product.price.toLocaleString('vi-VN')} VND
                </Card.Text>
                <Button
                    variant="primary"
                    className="mt-auto w-100 fw-bold"
                    onClick={() => onBuy(product.id)}
                    disabled={product.stock <= 0}
                >
                    {product.stock > 0 ? 'MUA NGAY' : 'TẠM HẾT'}
                </Button>
            </Card.Body>
        </Card>
    );
};

ProductCard.propTypes = {
    product: PropTypes.shape({
        id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
        name: PropTypes.string.isRequired,
        price: PropTypes.number.isRequired,
        stock: PropTypes.number.isRequired,
        category: PropTypes.string,
        img: PropTypes.string
    }).isRequired,
    onBuy: PropTypes.func.isRequired
};

export default ProductCard;