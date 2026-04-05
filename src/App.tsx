import React from "react";

type Issue = {
  id: number;
  status: string;
  owner: string;
  created: Date;
  effort: number;
  completionDate?: Date;
  title: string;
  priority: string;
};

type IssueRowProps = {
  issue: Issue;
};

class IssueRow extends React.Component<IssueRowProps> {
  formatDate(date?: Date) {
    return date
      ? date.toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric",
        })
      : "";
  }

  render() {
    const { issue } = this.props;

    const cellStyle: React.CSSProperties = {
      border: "1px solid silver",
      padding: "6px",
      textAlign: "left",
    };

    return (
      <tr>
        <td style={cellStyle}>{issue.id}</td>
        <td style={cellStyle}>{issue.status}</td>
        <td style={cellStyle}>{issue.owner}</td>
        <td style={cellStyle}>{this.formatDate(issue.created)}</td>
        <td style={cellStyle}>{issue.effort}</td>
        <td style={cellStyle}>{this.formatDate(issue.completionDate)}</td>
        <td style={cellStyle}>{issue.priority}</td>
        <td style={cellStyle}>{issue.title}</td>
      </tr>
    );
  }
}

type IssueTableProps = {
  issues: Issue[];
};

class IssueTable extends React.Component<IssueTableProps> {
  render() {
    const issueRows = this.props.issues.map((issue) => (
      <IssueRow key={issue.id} issue={issue} />
    ));

    const headerStyle: React.CSSProperties = {
      border: "1px solid silver",
      padding: "6px",
      backgroundColor: "#f4f4f4",
      textAlign: "left",
    };

    return (
      <table style={{ borderCollapse: "collapse", width: "100%" }}>
        <thead>
          <tr>
            <th style={headerStyle}>Id</th>
            <th style={headerStyle}>Status</th>
            <th style={headerStyle}>Owner</th>
            <th style={headerStyle}>Created</th>
            <th style={headerStyle}>Effort</th>
            <th style={headerStyle}>Completion Date</th>
            <th style={headerStyle}>Priority</th>
            <th style={headerStyle}>Title</th>
          </tr>
        </thead>
        <tbody>{issueRows}</tbody>
      </table>
    );
  }
}

class IssueFilter extends React.Component {
  render() {
    return <div>This is a placeholder for the issue filter.</div>;
  }
}

class IssueAdd extends React.Component {
  render() {
    return <div>This is a placeholder for an Issue Add entry form.</div>;
  }
}

const issues: Issue[] = [
  {
    id: 1,
    status: "Open",
    owner: "Ravan",
    created: new Date("2016-08-15"),
    effort: 5,
    completionDate: undefined,
    priority: "High",
    title: "Error in console when clicking Add",
  },
  {
    id: 2,
    status: "Assigned",
    owner: "Eddie",
    created: new Date("2016-08-16"),
    effort: 14,
    completionDate: new Date("2016-08-30"),
    priority: "Medium",
    title: "Missing bottom border on panel",
  },
  {
    id: 3,
    status: "New",
    owner: "David Nicholson",
    created: new Date(),
    effort: 8,
    completionDate: undefined,
    priority: "Low",
    title: "Submit button does not respond",
  },
];

class IssueList extends React.Component {
  render() {
    return (
      <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
        <h1>Issue Tracker</h1>
        <IssueFilter />
        <hr />
        <p>Total Issues: {issues.length}</p>
        <IssueTable issues={issues} />
        <hr />
        <IssueAdd />
      </div>
    );
  }
}

export default IssueList;