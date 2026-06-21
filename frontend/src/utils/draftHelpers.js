export const formatTemplateData = (template, categories) => {
  let formattedTitle = template.name;

  if (template.category_id && categories) {
    const category = categories.find(
      c => c.category_id === template.category_id
    );

    if (category?.category_prefix) {
      formattedTitle = `${category.category_prefix} - ${template.name}`;
    }
  }

  return {
    id: template.id,
    title: formattedTitle,
    originalTitle: template.name,
    description: template.description || "No description available",
    content: template.content,
    lockedSections: template.locked_sections,
    requiredApprovers: template.required_approvers,
    categoryId: template.category_id,
    createdBy: template.created_by,
    status: template.status,
    version: template.version || "1.0",
    createdAt: new Date(template.created_at).toLocaleDateString(),
    updatedAt: new Date(template.updated_at).toLocaleDateString(),
    isLocked:
      template.locked_sections &&
      JSON.parse(template.locked_sections).length > 0,
    hasApprovers:
      template.required_approvers &&
      JSON.parse(template.required_approvers).length > 0
  };
};

export const getCategoryNameById = (
  categoryId,
  categories
) => {
  if (!categories || !categoryId)
    return "Uncategorized";

  const category = categories.find(
    c => c.category_id === categoryId
  );

  return category
    ? category.category_name
    : `Category ${categoryId}`;
};

