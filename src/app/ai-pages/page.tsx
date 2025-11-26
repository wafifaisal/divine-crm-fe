'use client';

import { useState } from 'react';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '@/components/ui/Table';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Modal from '@/components/ui/Modal';
import Badge from '@/components/ui/Badge';
import { Card, CardHeader, CardBody } from '@/components/ui/Card';

interface AIPage {
  id: string;
  aiAgent: string;
  aiPages: string;
  base: string;
  prompt: string;
  status: 'active' | 'inactive' | 'training';
}

export default function AIPagesPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedPage, setSelectedPage] = useState<AIPage | null>(null);
  const [aiPages, setAiPages] = useState<AIPage[]>([
    {
      id: '1',
      aiAgent: 'Customer Service',
      aiPages: 'Support Bot',
      base: 'GPT-4',
      prompt: 'You are a helpful customer service agent. Answer questions politely and professionally.',
      status: 'active',
    },
    {
      id: '2',
      aiAgent: 'Sales',
      aiPages: 'Sales Assistant',
      base: 'GPT-4',
      prompt: 'You are a sales assistant. Help customers find the best products for their needs.',
      status: 'active',
    },
    {
      id: '3',
      aiAgent: 'Technical Support',
      aiPages: 'Tech Support Bot',
      base: 'GPT-3.5',
      prompt: 'You are a technical support specialist. Provide clear troubleshooting steps.',
      status: 'training',
    },
  ]);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return <Badge variant="success">Active</Badge>;
      case 'inactive':
        return <Badge variant="default">Inactive</Badge>;
      case 'training':
        return <Badge variant="warning">Training</Badge>;
      default:
        return <Badge>{status}</Badge>;
    }
  };

  const handleViewDetails = (page: AIPage) => {
    setSelectedPage(page);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">AI Pages</h1>
          <p className="text-gray-400 mt-1">Manage your AI agents and configurations</p>
        </div>
        <Button onClick={() => setIsModalOpen(true)}>
          + Create AI Agent
        </Button>
      </div>

      {selectedPage && (
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-white">Agent Details: {selectedPage.aiPages}</h2>
              <Button variant="ghost" size="sm" onClick={() => setSelectedPage(null)}>
                Close
              </Button>
            </div>
          </CardHeader>
          <CardBody>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-1">AI Agent</label>
                <p className="text-white">{selectedPage.aiAgent}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-1">Base Model</label>
                <p className="text-white">{selectedPage.base}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-1">Status</label>
                {getStatusBadge(selectedPage.status)}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">System Prompt</label>
                <div className="bg-gray-800 border border-gray-700 rounded-lg p-4">
                  <p className="text-gray-200 text-sm leading-relaxed">{selectedPage.prompt}</p>
                </div>
              </div>
              <div className="flex space-x-3 pt-4">
                <Button variant="primary">Edit Configuration</Button>
                <Button variant="secondary">Test Agent</Button>
                <Button variant="danger">Deactivate</Button>
              </div>
            </div>
          </CardBody>
        </Card>
      )}

      <div className="bg-gray-900 border border-gray-800 rounded-lg overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>AI Agent</TableHead>
              <TableHead>AI Pages</TableHead>
              <TableHead>Base Model</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {aiPages.map((page) => (
              <TableRow key={page.id}>
                <TableCell className="font-medium">{page.aiAgent}</TableCell>
                <TableCell>{page.aiPages}</TableCell>
                <TableCell>
                  <Badge variant="info">{page.base}</Badge>
                </TableCell>
                <TableCell>{getStatusBadge(page.status)}</TableCell>
                <TableCell className="text-right">
                  <div className="flex items-center justify-end space-x-2">
                    <Button variant="ghost" size="sm" onClick={() => handleViewDetails(page)}>
                      View
                    </Button>
                    <Button variant="secondary" size="sm">
                      Edit
                    </Button>
                    <Button variant="primary" size="sm">
                      Deploy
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
        title="Create New AI Agent"
        size="lg"
      >
        <form className="space-y-4">
          <Input label="AI Agent Name" placeholder="e.g., Customer Service" />
          <Input label="AI Page Name" placeholder="e.g., Support Bot" />

          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-300">Base Model</label>
            <div className="grid grid-cols-3 gap-3">
              <button
                type="button"
                className="p-3 border border-gray-700 rounded-lg hover:border-primary-500 hover:bg-gray-800 transition-all"
              >
                <div className="text-white font-medium">GPT-4</div>
                <div className="text-xs text-gray-400">Most capable</div>
              </button>
              <button
                type="button"
                className="p-3 border border-gray-700 rounded-lg hover:border-primary-500 hover:bg-gray-800 transition-all"
              >
                <div className="text-white font-medium">GPT-3.5</div>
                <div className="text-xs text-gray-400">Fast & efficient</div>
              </button>
              <button
                type="button"
                className="p-3 border border-gray-700 rounded-lg hover:border-primary-500 hover:bg-gray-800 transition-all"
              >
                <div className="text-white font-medium">Claude</div>
                <div className="text-xs text-gray-400">Anthropic AI</div>
              </button>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">System Prompt</label>
            <textarea
              rows={6}
              className="w-full px-3 py-2 bg-gray-900 border border-gray-700 rounded-md text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
              placeholder="Enter the system prompt for your AI agent..."
            />
          </div>

          <div className="flex justify-end space-x-3 pt-4">
            <Button variant="ghost" onClick={() => setIsModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit">
              Create Agent
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
