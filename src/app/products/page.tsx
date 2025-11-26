'use client';

import { useState } from 'react';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '@/components/ui/Table';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Modal from '@/components/ui/Modal';
import Badge from '@/components/ui/Badge';

interface Product {
  id: string;
  code: string;
  name: string;
  price: number;
  stock: number;
  subscriberFee: string;
}

export default function ProductsPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [products, setProducts] = useState<Product[]>([
    {
      id: '1',
      code: 'PRD-001',
      name: 'Basic Plan',
      price: 29.99,
      stock: 100,
      subscriberFee: 'Monthly',
    },
    {
      id: '2',
      code: 'PRD-002',
      name: 'Premium Plan',
      price: 79.99,
      stock: 50,
      subscriberFee: 'Monthly',
    },
    {
      id: '3',
      code: 'PRD-003',
      name: 'Enterprise',
      price: 199.99,
      stock: 25,
      subscriberFee: 'Yearly',
    },
  ]);

  const getStockBadge = (stock: number) => {
    if (stock > 50) return <Badge variant="success">{stock}</Badge>;
    if (stock > 20) return <Badge variant="warning">{stock}</Badge>;
    return <Badge variant="danger">{stock}</Badge>;
  };

  const filteredProducts = products.filter((product) =>
    Object.values(product).some((value) =>
      value.toString().toLowerCase().includes(searchQuery.toLowerCase())
    )
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Products</h1>
          <p className="text-gray-400 mt-1">Manage your product catalog and inventory</p>
        </div>
        <Button onClick={() => setIsModalOpen(true)}>
          + Add New Product
        </Button>
      </div>

      <div className="bg-gray-900 border border-gray-800 rounded-lg p-4">
        <div className="flex items-center space-x-4">
          <div className="flex-1">
            <Input
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <Button variant="secondary">
            Export
          </Button>
        </div>
      </div>

      <div className="bg-gray-900 border border-gray-800 rounded-lg overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Code</TableHead>
              <TableHead>Name</TableHead>
              <TableHead>Price</TableHead>
              <TableHead>Stock</TableHead>
              <TableHead>Subscriber Fee</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredProducts.map((product) => (
              <TableRow key={product.id}>
                <TableCell className="font-medium">{product.code}</TableCell>
                <TableCell className="font-semibold">{product.name}</TableCell>
                <TableCell className="text-green-400">${product.price.toFixed(2)}</TableCell>
                <TableCell>{getStockBadge(product.stock)}</TableCell>
                <TableCell>{product.subscriberFee}</TableCell>
                <TableCell className="text-right">
                  <div className="flex items-center justify-end space-x-2">
                    <Button variant="ghost" size="sm">
                      View
                    </Button>
                    <Button variant="secondary" size="sm">
                      Edit
                    </Button>
                    <Button variant="danger" size="sm">
                      Delete
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Add New Product"
        size="md"
      >
        <form className="space-y-4">
          <Input label="Product Code" placeholder="PRD-###" />
          <Input label="Product Name" placeholder="Enter product name" />

          <div className="grid grid-cols-2 gap-4">
            <Input label="Price" type="number" placeholder="0.00" step="0.01" />
            <Input label="Stock" type="number" placeholder="0" />
          </div>

          <Input label="Subscriber Fee" placeholder="Monthly/Yearly/One-time" />

          <div className="flex justify-end space-x-3 pt-4">
            <Button variant="ghost" onClick={() => setIsModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit">
              Save Product
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
