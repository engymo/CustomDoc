import React, { useState } from 'react'
import { formatTemplateData, getCategoryNameById } from "../../../../../../utils/draftHelpers";
import { Pagination } from "antd";


const MyDraftsTable = ({
    draftTemplates,
    categories,
    handleEditTemplate,
    handleDeleteTemplate
}) => {

    // search term state
    const [searchTerm, setSearchTerm] = useState("");
    // filter templates based on search term
    const filteredTemplates = draftTemplates.filter((template) =>
        template.name
            ?.toLowerCase()
            .includes(searchTerm.toLowerCase())
    );
    // pagination

    const [currentPage, setCurrentPage] = useState(1);
    const pageSize = 10;
    // active row state
    const [activeRow, setActiveRow] = useState(null);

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

    // Table

    return (
        <>
            <div className="mb-4 flex justify-end">
                <input
                    type="text"
                    placeholder="Search template..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-72 rounded-lg border border-slate-300 px-4 py-2 outline-none" />
            </div>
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
                        {filteredTemplates.map((template) => {
                            const formattedTemplate = formatTemplateData(template);

                            return (
                                <tr
                                    onClick={() => setActiveRow(template.id)}

                                    key={template.id}
                                    className={`border-t hover:bg-gray-50 ${activeRow === template.id ? "bg-blue-50" : ""}`}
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

            <Pagination
                current={currentPage}
                total={draftTemplates.length}
                pageSize={pageSize}
                onChange={(page) => setCurrentPage(page)}
            />
        </>
    )
}

export default MyDraftsTable
