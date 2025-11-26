'use client';

import { useState } from 'react';
import { Card, CardHeader, CardBody } from '@/components/ui/Card';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '@/components/ui/Table';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';

interface Message {
  id: string;
  aiPage: string;
  status: string;
  message: string;
  timestamp: string;
}

export default function MessagesPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      aiPage: 'Customer Service Bot',
      status: 'Active',
      message: 'API key configured successfully. Bot is ready to handle customer inquiries.',
      timestamp: '2025/11/26 10:15',
    },
    {
      id: '2',
      aiPage: 'Sales Assistant',
      status: 'Warning',
      message: 'API rate limit approaching. Consider upgrading your plan for better performance.',
      timestamp: '2025/11/26 09:30',
    },
    {
      id: '3',
      aiPage: 'Support Agent',
      status: 'Error',
      message: 'Failed to connect to AI service. Please check your API credentials.',
      timestamp: '2025/11/26 08:45',
    },
  ]);

  const getStatusBadge = (status: string) => {
    switch (status.toLowerCase()) {
      case 'active':
        return <Badge variant="success">{status}</Badge>;
      case 'warning':
        return <Badge variant="warning">{status}</Badge>;
      case 'error':
        return <Badge variant="danger">{status}</Badge>;
      default:
        return <Badge>{status}</Badge>;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Messages & Information</h1>
          <p className="text-gray-400 mt-1">System messages and notifications</p>
        </div>
        <Button>
          Clear All
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {messages.map((message) => (
          <Card key={message.id}>
            <CardBody>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <h3 className="text-lg font-semibold text-white">{message.aiPage}</h3>
                    {getStatusBadge(message.status)}
                  </div>
                  <p className="text-gray-300 text-sm leading-relaxed mb-3">{message.message}</p>
                  <p className="text-xs text-gray-500">{message.timestamp}</p>
                </div>
                <Button variant="ghost" size="sm">
                  Dismiss
                </Button>
              </div>
            </CardBody>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <h2 className="text-lg font-semibold text-white">AI Pages Status</h2>
        </CardHeader>
        <CardBody>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>AI Page</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Last Update</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {messages.map((message) => (
                <TableRow key={message.id}>
                  <TableCell className="font-medium">{message.aiPage}</TableCell>
                  <TableCell>{getStatusBadge(message.status)}</TableCell>
                  <TableCell className="text-sm text-gray-400">{message.timestamp}</TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="sm">
                      View Details
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardBody>
      </Card>
    </div>
  );
}
