'use client';

import { useState } from 'react';
import { Card, CardHeader, CardBody } from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Modal from '@/components/ui/Modal';
import Badge from '@/components/ui/Badge';

interface Proposal {
  id: string;
  customerName: string;
  email: string;
  phone: string;
  date: string;
  status: 'pending' | 'approved' | 'rejected';
  amount: number;
}

export default function ProposalsPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [proposals, setProposals] = useState<Proposal[]>([
    {
      id: '1',
      customerName: 'John Anderson',
      email: 'john.anderson@email.com',
      phone: '+1 234 567 8900',
      date: '2025/11/20',
      status: 'pending',
      amount: 5000,
    },
    {
      id: '2',
      customerName: 'Sarah Martinez',
      email: 'sarah.martinez@email.com',
      phone: '+1 234 567 8901',
      date: '2025/11/21',
      status: 'approved',
      amount: 7500,
    },
    {
      id: '3',
      customerName: 'Michael Chen',
      email: 'michael.chen@email.com',
      phone: '+1 234 567 8902',
      date: '2025/11/22',
      status: 'pending',
      amount: 3200,
    },
  ]);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'approved':
        return <Badge variant="success">Approved</Badge>;
      case 'rejected':
        return <Badge variant="danger">Rejected</Badge>;
      case 'pending':
        return <Badge variant="warning">Pending</Badge>;
      default:
        return <Badge>{status}</Badge>;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Proposals</h1>
          <p className="text-gray-400 mt-1">Customer proposals and quotes</p>
        </div>
        <Button onClick={() => setIsModalOpen(true)}>
          + Create Proposal
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {proposals.map((proposal) => (
          <Card key={proposal.id}>
            <CardHeader>
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-white">{proposal.customerName}</h3>
                {getStatusBadge(proposal.status)}
              </div>
            </CardHeader>
            <CardBody>
              <div className="space-y-3">
                <div className="flex items-start">
                  <div className="flex-shrink-0 w-24 text-sm text-gray-400">Email</div>
                  <div className="text-sm text-gray-200">{proposal.email}</div>
                </div>
                <div className="flex items-start">
                  <div className="flex-shrink-0 w-24 text-sm text-gray-400">Phone</div>
                  <div className="text-sm text-gray-200">{proposal.phone}</div>
                </div>
                <div className="flex items-start">
                  <div className="flex-shrink-0 w-24 text-sm text-gray-400">Date</div>
                  <div className="text-sm text-gray-200">{proposal.date}</div>
                </div>
                <div className="flex items-start">
                  <div className="flex-shrink-0 w-24 text-sm text-gray-400">Amount</div>
                  <div className="text-lg font-semibold text-green-400">${proposal.amount.toLocaleString()}</div>
                </div>
              </div>

              <div className="flex items-center space-x-2 mt-6 pt-4 border-t border-gray-800">
                <Button variant="ghost" size="sm" className="flex-1">
                  View Details
                </Button>
                <Button variant="secondary" size="sm" className="flex-1">
                  Edit
                </Button>
                <Button variant="primary" size="sm" className="flex-1">
                  Send
                </Button>
              </div>
            </CardBody>
          </Card>
        ))}
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Create New Proposal"
        size="lg"
      >
        <form className="space-y-4">
          <Input label="Customer Name" placeholder="Enter customer name" />

          <div className="grid grid-cols-2 gap-4">
            <Input label="Email" type="email" placeholder="customer@email.com" />
            <Input label="Phone" type="tel" placeholder="+1 234 567 8900" />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Input label="Date" type="date" />
            <Input label="Amount" type="number" placeholder="0.00" step="0.01" />
          </div>

          <div className="flex justify-end space-x-3 pt-4">
            <Button variant="ghost" onClick={() => setIsModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit">
              Create Proposal
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
