import React from 'react'
import { formatTemplateData, getCategoryNameById} from "../../../../../../utils/draftHelpers";

const MyDraftsTable = ({
    draftTemplates,
    categories,
    handleEditTemplate,
    handleDeleteTemplate
}) => {

    // table data
    const columns = [
        {
            header: "Title",
            render: (template, formattedTemplate) => formattedTemplate.title,
        },
        {
            header: "Category",
            render: (template) => (
                <span className="rounded-md bg-slate-100 px-2 py-1 text-slate-700">
                    {getCategoryNameById(template.category_id, categories)}
                </span>
            ),
        },
        {
            header: "Version",
            render: (_, formattedTemplate) => formattedTemplate.version,
        },
        {
            header: "Created",
            render: (_, formattedTemplate) => formattedTemplate.createdAt,
        },
        {
            header: "Status",
            render: () => (
                <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-medium text-amber-700">
                    Draft
                </span>
            ),
        },
        {
            header: "Actions",
            render: (template) => (
                <div className="flex justify-center gap-2">
                    <button
                        onClick={() => handleEditTemplate(template)}
                        className="rounded bg-blue-600 px-3 py-1 text-white hover:bg-blue-700"
                    >
                        Review
                    </button>

                    <button
                        onClick={() => handleDeleteTemplate(template.id)}
                        className="rounded bg-red-600 px-3 py-1 text-white hover:bg-red-700"
                    >
                        Delete
                    </button>
                </div>
            ),
        },
    ];
    return (
        <div className="overflow-x-auto">
            <table className="w-full overflow-hidden rounded-xl bg-white shadow-sm">
                <thead className="bg-gray-100">
                    <tr>
                        {columns.map((column) => (
                            <th
                                key={column.header}
                                className="text-center py-3"
                            >
                                {column.header}
                            </th>
                        ))}
                    </tr>
                </thead>

                <tbody>
                    {draftTemplates.map((template) => {
                        const formattedTemplate = formatTemplateData(template);

                        return (
                            <tr
                                key={template.id}
                                className="border-t hover:bg-gray-50"
                            >
                                {columns.map((column) => (
                                    <td
                                        key={column.header}
                                        className="px-4 py-3 text-center"
                                    >
                                        {column.render(template, formattedTemplate)}
                                    </td>
                                ))}
                            </tr>
                        );
                    })}
                </tbody>
            </table>
        </div>
    )
}

export default MyDraftsTable
