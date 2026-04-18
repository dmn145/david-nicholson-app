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

function formatDate(date: Date): string {
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

const borderedStyle: React.CSSProperties = {
  border: "1px solid silver",
  padding: "6px",
};

class IssueRow extends React.Component<{
  issue: Issue;
  deleteIssue: (id: number) => void;
}> {
  render() {
    const { issue, deleteIssue } = this.props;

    return (
      <tr>
        <td style={borderedStyle}>{issue.id}</td>
        <td style={borderedStyle}>{issue.status}</td>
        <td style={borderedStyle}>{issue.owner}</td>
        <td style={borderedStyle}>{formatDate(issue.created)}</td>
        <td style={borderedStyle}>{issue.effort}</td>
        <td style={borderedStyle}>
          {issue.completionDate ? formatDate(issue.completionDate) : ""}
        </td>
        <td style={borderedStyle}>{issue.title}</td>
        <td style={borderedStyle}>{issue.priority}</td>
        <td style={borderedStyle}>
          <button onClick={() => deleteIssue(issue.id)}>Delete</button>
        </td>
      </tr>
    );
  }
}

class IssueTable extends React.Component<{
  issues: Issue[];
  deleteIssue: (id: number) => void;
}> {
  render() {
    const issueRows = this.props.issues.map((issue) => (
      <IssueRow
        key={issue.id}
        issue={issue}
        deleteIssue={this.props.deleteIssue}
      />
    ));

    return (
      <table style={{ borderCollapse: "collapse", width: "100%" }}>
        <thead>
          <tr>
            <th style={borderedStyle}>Id</th>
            <th style={borderedStyle}>Status</th>
            <th style={borderedStyle}>Owner</th>
            <th style={borderedStyle}>Created</th>
            <th style={borderedStyle}>Effort</th>
            <th style={borderedStyle}>Completion Date</th>
            <th style={borderedStyle}>Title</th>
            <th style={borderedStyle}>Priority</th>
            <th style={borderedStyle}>Actions</th>
          </tr>
        </thead>
        <tbody>{issueRows}</tbody>
      </table>
    );
  }
}

class IssueFilter extends React.Component {
  render() {
    return <div></div>;
  }
}

type IssueAddProps = {
  addIssue: (issue: Issue) => void;
};

type IssueAddState = {
  owner: string;
  title: string;
  effort: string;
  completionDate: string;
  priority: string;
  ownerError: string;
  titleError: string;
  effortError: string;
};

class IssueAdd extends React.Component<IssueAddProps, IssueAddState> {
  constructor(props: IssueAddProps) {
    super(props);
    this.state = {
      owner: "",
      title: "",
      effort: "",
      completionDate: "",
      priority: "Low",
      ownerError: "",
      titleError: "",
      effortError: "",
    };
  }

  handleOwnerChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    this.setState({ owner: e.target.value });
  };

  handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    this.setState({ title: e.target.value });
  };

  handleEffortChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    this.setState({ effort: e.target.value });
  };

  handleCompletionDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    this.setState({ completionDate: e.target.value });
  };

  handlePriorityChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    this.setState({ priority: e.target.value });
  };

  validateForm = (): boolean => {
    let ownerError = "";
    let titleError = "";
    let effortError = "";

    if (this.state.owner.trim().length < 3) {
      ownerError = "Owner must be at least 3 characters.";
    }

    if (this.state.title.trim().length < 5) {
      titleError = "Title must be at least 5 characters.";
    }

    const effortNumber = Number(this.state.effort);
    if (
      this.state.effort.trim() === "" ||
      Number.isNaN(effortNumber) ||
      effortNumber <= 0
    ) {
      effortError = "Effort must be a positive number.";
    }

    this.setState({
      ownerError,
      titleError,
      effortError,
    });

    return !ownerError && !titleError && !effortError;
  };

  handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!this.validateForm()) {
      return;
    }

    const newIssue: Issue = {
      id: 0,
      status: "Open",
      owner: this.state.owner,
      created: new Date(),
      effort: Number(this.state.effort),
      completionDate: this.state.completionDate
        ? new Date(this.state.completionDate)
        : undefined,
      title: this.state.title,
      priority: this.state.priority,
    };

    this.props.addIssue(newIssue);

    this.setState({
      owner: "",
      title: "",
      effort: "",
      completionDate: "",
      priority: "Low",
      ownerError: "",
      titleError: "",
      effortError: "",
    });
  };

  render() {
    return (
      <div
        style={{
          border: "1px solid #ccc",
          padding: "16px",
          marginTop: "20px",
          borderRadius: "6px",
        }}
      >
        <h3>Add New Issue</h3>

        <form onSubmit={this.handleSubmit}>
          <div style={{ marginBottom: "10px" }}>
            <input
              type="text"
              name="owner"
              placeholder="Owner"
              value={this.state.owner}
              onChange={this.handleOwnerChange}
              style={{ padding: "8px", width: "240px" }}
            />
            {this.state.ownerError && (
              <div style={{ color: "red", marginTop: "4px" }}>
                {this.state.ownerError}
              </div>
            )}
          </div>

          <div style={{ marginBottom: "10px" }}>
            <input
              type="text"
              name="title"
              placeholder="Title"
              value={this.state.title}
              onChange={this.handleTitleChange}
              style={{ padding: "8px", width: "240px" }}
            />
            {this.state.titleError && (
              <div style={{ color: "red", marginTop: "4px" }}>
                {this.state.titleError}
              </div>
            )}
          </div>

          <div style={{ marginBottom: "10px" }}>
            <input
              type="number"
              name="effort"
              placeholder="Effort"
              value={this.state.effort}
              onChange={this.handleEffortChange}
              style={{ padding: "8px", width: "240px" }}
            />
            {this.state.effortError && (
              <div style={{ color: "red", marginTop: "4px" }}>
                {this.state.effortError}
              </div>
            )}
          </div>

          <div style={{ marginBottom: "10px" }}>
            <input
              type="date"
              name="completionDate"
              value={this.state.completionDate}
              onChange={this.handleCompletionDateChange}
              style={{ padding: "8px", width: "240px" }}
            />
          </div>

          <div style={{ marginBottom: "10px" }}>
            <select
              name="priority"
              value={this.state.priority}
              onChange={this.handlePriorityChange}
              style={{ padding: "8px", width: "240px" }}
            >
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>
          </div>

          <button
            type="submit"
            style={{
              padding: "10px 16px",
              border: "none",
              borderRadius: "4px",
              backgroundColor: "#222",
              color: "#fff",
              cursor: "pointer",
            }}
          >
            Add Issue
          </button>
        </form>
      </div>
    );
  }
}

type IssueListState = {
  issues: Issue[];
};

class IssueList extends React.Component<{}, IssueListState> {
  constructor(props: {}) {
    super(props);
    this.state = {
      issues: [
        {
          id: 1,
          status: "Open",
          owner: "John",
          created: new Date("2016-08-15"),
          effort: 5,
          completionDate: undefined,
          title: "Error in console when clicking Add",
          priority: "High",
        },
        {
          id: 2,
          status: "Assigned",
          owner: "Emma",
          created: new Date("2016-08-16"),
          effort: 14,
          completionDate: new Date("2016-08-30"),
          title: "Missing bottom border on panel",
          priority: "Low",
        },
      ],
    };
  }

  addIssue = (issue: Issue) => {
    console.log("Before addIssue setState:", this.state.issues);

    const newId =
      this.state.issues.length > 0
        ? Math.max(...this.state.issues.map((i) => i.id)) + 1
        : 1;

    const updatedIssue: Issue = {
      ...issue,
      id: newId,
    };

    this.setState((prevState) => ({
      issues: [...prevState.issues, updatedIssue],
    }));

    console.log("After addIssue setState (still old state):", this.state.issues);
  };

  deleteIssue = (id: number) => {
    console.log("Before deleteIssue setState:", this.state.issues);

    this.setState((prevState) => ({
      issues: prevState.issues.filter((issue) => issue.id !== id),
    }));

    console.log(
      "After deleteIssue setState (still old state):",
      this.state.issues
    );
  };

  render() {
    return (
      <React.Fragment>
        <h1>Issue Tracker</h1>
        <IssueFilter />
        <hr />
        <p>Total Issues: {this.state.issues.length}</p>
        <IssueTable
          issues={this.state.issues}
          deleteIssue={this.deleteIssue}
        />
        <hr />
        <IssueAdd addIssue={this.addIssue} />
      </React.Fragment>
    );
  }
}

export default IssueList;