// import React from "react";
// import { Card, Avatar, Badge, Typography, Tooltip, Tag, Space, Button, Divider } from "antd";
// import {
//     FileOutlined,
//     FileTextOutlined,
//     FilePdfOutlined,
//     LockOutlined,
//     UserOutlined,
//     CalendarOutlined,
//     BranchesOutlined,
//     EyeOutlined,
//     DeleteOutlined,
//     FolderOutlined
// } from "@ant-design/icons";

// const { Title, Text, Paragraph } = Typography;

// const getTemplateIcon = (template) => {
//     const templateName = template.title || template.name || "";

//     if (templateName.toLowerCase().includes("contract")) {
//         return <FileTextOutlined />;
//     } else if (templateName.toLowerCase().includes("proposal")) {
//         return <FilePdfOutlined />;
//     } else {
//         return <FileOutlined />;
//     }
// };
  
// const DraftCard = ({
//     template,
//     formattedTemplate,
//     getCategoryNameById,
//     onReview,
//     onDelete
// }) => {
//     return (
//         <Card
//             hoverable
//             className="draft-template-card"
//             style={{
//                 height: '320px', 
//                 width: '100%',
//                 display: 'flex',
//                 flexDirection: 'column',
//                 borderLeft: '4px solid #faad14',
//                 opacity: 0.95
//             }}
//             bodyStyle={{
//                 padding: '16px',
//                 height: '100%',
//                 display: 'flex',
//                 flexDirection: 'column'
//             }}
//         >
//             <div style={{ display: 'flex', alignItems: 'flex-start', marginBottom: 12 }}>
//                 <Badge
//                     count={`v${formattedTemplate.version}`}
//                     style={{
//                         backgroundColor: '#faad14',
//                         fontSize: '10px',
//                         height: '18px',
//                         lineHeight: '18px',
//                         minWidth: '28px'
//                     }}
//                 >
//                     <Avatar
//                         icon={getTemplateIcon(template)}
//                         size={48}
//                         style={{
//                             backgroundColor: '#f5f5f5',
//                             color: '#8c8c8c'
//                         }}
//                     />
//                 </Badge>
//                 <div style={{ flex: 1, marginLeft: 12 }}>
//                     <Tooltip title={formattedTemplate.title}>
//                         <Title
//                             level={5}
//                             ellipsis={{ rows: 2 }}
//                             style={{
//                                 marginBottom: 4,
//                                 color: '#595959',
//                                 fontSize: '14px',
//                                 lineHeight: '1.3'
//                             }}
//                         >
//                             {formattedTemplate.title}
//                         </Title>
//                     </Tooltip>
//                 </div>
//             </div>

//             <div style={{ flex: 1, marginBottom: 12 }}>
//                 <Paragraph
//                     ellipsis={{ rows: 2 }}
//                     type="secondary"
//                     style={{ fontSize: '12px', marginBottom: 8 }}
//                 >
//                     {formattedTemplate.description}
//                 </Paragraph>
//             </div>

//             <div style={{ marginBottom: 12 }}>
//                 <Space wrap size={[4, 4]}>
//                     {formattedTemplate.categoryId && (
//                         <Tag color="default" size="small">
//                             <FolderOutlined /> {getCategoryNameById(template.category_id)}
//                         </Tag>
//                     )}
//                     {formattedTemplate.isLocked && (
//                         <Tag color="default" size="small">
//                             <LockOutlined /> Locked
//                         </Tag>
//                     )}
//                     {formattedTemplate.hasApprovers && (
//                         <Tag color="default" size="small">
//                             <UserOutlined /> Approvers
//                         </Tag>
//                     )}
//                     <Tag color="warning" size="small">
//                         <FileOutlined /> Draft
//                     </Tag>
//                 </Space>
//             </div>

//             <div style={{ marginTop: 'auto' }}>
//                 <Divider style={{ margin: '8px 0' }} />
//                 <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
//                     <div style={{ fontSize: '11px' }}>
//                         <Text type="secondary" style={{ display: 'block' }}>
//                             <CalendarOutlined /> Created: {formattedTemplate.createdAt}
//                         </Text>
//                         <Text type="secondary">
//                             <BranchesOutlined /> Version: {formattedTemplate.version}
//                         </Text>
//                     </div>
//                     <Space size={4}>
//                         <Button
//                             type="primary"
//                             icon={<EyeOutlined />}
//                             size="small"
//                             onClick={() => onReview(template)}
//                         >
//                             Review
//                         </Button>
//                         <Tooltip title="Delete Draft">
//                             <Button
//                                 type="text"
//                                 icon={<DeleteOutlined />}
//                                 size="small"
//                                 danger
//                                 onClick={() => onDelete(template.id)}
//                             />
//                         </Tooltip>
//                     </Space>
//                 </div>
//             </div>
            
//         </Card>

        
//     );
// };

// export default DraftCard;