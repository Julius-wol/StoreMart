// src/pages/MainComponent.js
import React, { useState, useContext } from 'react';
import { FoodContext } from '../context/FoodContext';
import ProductCard from '../components/ProductCard';
import { Container, Row, Col, Form } from 'react-bootstrap';

const MainComponent = () => {
    const { state, buyFood } = useContext(FoodContext);
    const { foods, loading, error } = state;

    // State cho Search, Filter, Sort
    const [searchTerm, setSearchTerm] = useState('');
    const [priceRange, setPriceRange] = useState('all');
    const [sortType, setSortType] = useState('none');
    // const [categoryFilter, setCategoryFilter] = useState('all'); // Nếu có trường category

    // Pipeline xử lý dữ liệu
    const processedProducts = foods
        // 1. Search-as-you-type
        .filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase()))
        // 2. Price Range Filter
        .filter(p => {
            if (priceRange === 'under50') return p.price < 50000;
            if (priceRange === '50to100') return p.price >= 50000 && p.price <= 100000;
            if (priceRange === 'over100') return p.price > 100000;
            return true;
        })
        // 2b. Category Filter (Nếu có trường category)
        // .filter(p => {
        //     if (categoryFilter === 'all') return true;
        //     return p.category === categoryFilter;
        // })
        // 3. Multi-sort (Tên A-Z, Giá Tăng/Giảm, Ngày)
        .sort((a, b) => {
            if (sortType === 'name-asc') return a.name.localeCompare(b.name);
            if (sortType === 'price-asc') return a.price - b.price;
            if (sortType === 'price-desc') return b.price - a.price;
            // Sắp xếp theo ngày (Nếu có trường date)
            // if (sortType === 'date-newest') return new Date(b.date) - new Date(a.date);
            // if (sortType === 'date-oldest') return new Date(a.date) - new Date(b.date);
            return 0;
        });

    return (
        <Container className="py-4">
            {/* Trạng thái Loading */}
            {loading && (
                <div className="text-center py-5">
                    <div className="spinner-border text-primary mb-3" role="status">
                        <span className="visually-hidden">Loading...</span>
                    </div>
                    <p className="fs-5 text-muted">🔄 Đang tải dữ liệu...</p>
                </div>
            )}

            {/* Trạng thái Error */}
            {error && (
                <div className="alert alert-danger alert-dismissible fade show" role="alert">
                    <strong>❌ Lỗi!</strong> {error}
                    <button type="button" className="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
                </div>
            )}

            {/* Nội dung chính - chỉ hiển thị khi không loading và không có error */}
            {!loading && !error && (
                <>
                    {/* Control Bar */}
                    <Row className="mb-4 g-3 bg-light p-3 rounded shadow-sm">
                        <Col md={4}>
                            <Form.Control
                                placeholder="🔍 Tìm tên sản phẩm..."
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </Col>
                        {/* Nếu có trường category, bỏ comment dòng dưới */}
                        {/* <Col md={4}>
                            <Form.Select onChange={(e) => setCategoryFilter(e.target.value)}>
                                <option value="all">Tất cả danh mục</option>
                                <option value="Meat">Thịt (Meat)</option>
                                <option value="Fish">Cá (Fish)</option>
                                <option value="Seafood">Hải sản (Seafood)</option>
                            </Form.Select>
                        </Col> */}
                        <Col md={4}>
                            <Form.Select onChange={(e) => setPriceRange(e.target.value)}>
                                <option value="all">Mọi mức giá</option>
                                <option value="under50">Dưới 50.000đ</option>
                                <option value="50to100">50.000đ - 100.000đ</option>
                                {/* Nếu có trường date, bỏ comment các option dưới */}
                                {/* <option value="date-newest">Ngày: Mới nhất</option> */}
                                {/* <option value="date-oldest">Ngày: Cũ nhất</option> */}
                                <option value="over100">Trên 100.000đ</option>
                            </Form.Select>
                        </Col>
                        <Col md={4}>
                            <Form.Select onChange={(e) => setSortType(e.target.value)}>
                                <option value="none">Sắp xếp: Mặc định</option>
                                <option value="name-asc">Tên: A đến Z</option>
                                <option value="price-asc">Giá: Thấp đến Cao</option>
                                <option value="price-desc">Giá: Cao đến Thấp</option>
                            </Form.Select>
                        </Col>
                    </Row>

                    {/* Render List */}
                    <Row className="g-4">
                        {processedProducts.length > 0 ? (
                            processedProducts.map(product => (
                                <Col key={product.id} lg={4} md={6}>
                                    <ProductCard product={product} onBuy={buyFood} />
                                </Col>
                            ))
                        ) : (
                            <div className="text-center py-5 w-100">
                                <p className="fs-5 text-muted">😕 Không tìm thấy sản phẩm phù hợp</p>
                            </div>
                        )}
                    </Row>
                </>
            )}
        </Container>
    );
};

export default MainComponent;