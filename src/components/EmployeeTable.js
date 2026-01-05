import React from "react";

export default function EmployeeTable({ data, onEdit, onDelete }) {
    return (
        <table>
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Image</th>
                    <th>Name</th>
                    <th>Gender</th>
                    <th>DOB</th>
                    <th>State</th>
                    <th>Status</th>
                    <th>Actions</th>
                </tr>
            </thead>
            <tbody>
                {data.map((e) => (
                    <tr key={e.id}>
                        <td>{e.id}</td>
                        <td>{e.image && <img src={e.image} width="40" alt="image.js" />}</td>
                        <td>{e.name}</td>
                        <td>{e.gender}</td>
                        <td>{e.dob}</td>
                        <td>{e.state}</td>

                        <td className={e.active ? "status-active" : "status-inactive"}>
                            {e.active ? "Active" : "Inactive"}
                        </td>

                        <td>
                            <button onClick={() => onEdit(e)}>Edit</button>
                            <button onClick={() => onDelete(e.id)}>Delete</button>
                            <button onClick={() => window.print()}>Print</button>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
}
