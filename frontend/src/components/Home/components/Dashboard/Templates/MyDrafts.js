import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {
  formatTemplateData,
  getCategoryNameById
} from '../../../../../utils/draftHelpers';

import DraftCard from './DraftCard';
import { errorAlert, confirmAlert } from '../../../../../utils/alerts';
import {
  Card,
  List,
  Typography,
  Empty,
  Skeleton,
  message
} from 'antd';
import MyDraftsTable from './components/MyDraftsTable';
import { EditOutlined } from '@ant-design/icons';

const { Title, Text } = Typography;

const MyDrafts = ({ user, templates, categories, handleEditTemplate }) => {
  const [loading, setLoading] = useState(true);
  const [draftTemplates, setDraftTemplates] = useState([]);

  useEffect(() => {
    const fetchDraftTemplates = () => {
      try {
        setLoading(true);
        if (templates && templates.length > 0 && user?.id != null) {
          const uid = Number(user.id);
          const oid = user.orgId != null ? Number(user.orgId) : null;
          const userDrafts = templates.filter(
            (t) =>
              String(t.status ?? '').toLowerCase() === 'draft' &&
              Number(t.created_by) === uid &&
              (oid == null || Number(t.organization_id) === oid)
          );

          const draftMap = new Map();
          userDrafts.forEach(draft => {
            const key = draft.name;
            const existingDraft = draftMap.get(key);

            if (!existingDraft || new Date(draft.updated_at) > new Date(existingDraft.updated_at)) {
              draftMap.set(key, draft);
            }
          });

          const latestDrafts = Array.from(draftMap.values()).sort(
            (a, b) => new Date(b.updated_at) - new Date(a.updated_at)
          );

          setDraftTemplates(latestDrafts);
        } else {
          setDraftTemplates([]);
        }
      } catch (error) {
        console.error("Failed to fetch draft templates:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchDraftTemplates();
  }, [user, templates]);

  const handleDeleteTemplate = async (templateId) => {
    confirmAlert(
      'Delete this Draft',
      `This action cannot be undone.`,
      'Yes, proceed',
      'Cancel'
    ).then(async (result) => {
      if (result.isConfirmed) {
        try {
          await axios.delete(`/api/remove_template/${templateId}`);
          const updatedTemplates = draftTemplates.filter(t => t.id !== templateId);
          setDraftTemplates(updatedTemplates);
          message.success('Draft template deleted successfully');
        } catch (error) {
          console.error('Failed to delete Draft template:', error);
          errorAlert('Failed to delete Draft template');
        }
      }
    });
  };

  const renderDraftItem = (template) => {
    const formattedTemplate = formatTemplateData(template);

    return (
      <List.Item key={template.id}>
        <DraftCard
          template={template}
          formattedTemplate={formattedTemplate}
          getCategoryNameById={(id) => getCategoryNameById(id, categories)}
          onReview={handleEditTemplate}
          onDelete={handleDeleteTemplate}
        />
      </List.Item>
    );
  };

  return (
    <div className="drafts-dashboard">
      <Card>
        <div style={{ marginBottom: 24 }}>
          <Title level={3} style={{ margin: 0, color: '#595959' }}>
            <EditOutlined style={{ marginRight: 8 }} />
            My Draft Templates
            <Text type="secondary" style={{ fontSize: '16px', fontWeight: 'normal', marginLeft: 8 }}>
              ({draftTemplates.length} templates)
            </Text>
          </Title>
          <Text type="secondary" style={{ display: 'block', marginTop: 4 }}>
            Templates that you've created but haven't submitted for approval yet
          </Text>
        </div>

        {loading ? (
          <Skeleton active paragraph={{ rows: 6 }} />
        ) : draftTemplates.length === 0 ? (
          <Empty
            description="No draft templates found"
            image={Empty.PRESENTED_IMAGE_SIMPLE}
          >
            <Text type="secondary">
              Create a new template to get started with your drafts
            </Text>
          </Empty>
        ) : (

          <MyDraftsTable
            draftTemplates={draftTemplates}
            categories={categories}
            handleEditTemplate={handleEditTemplate}
            handleDeleteTemplate={handleDeleteTemplate}
          />
        )}
      </Card>
    </div>
  );
};

export default MyDrafts;