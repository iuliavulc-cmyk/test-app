import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import { IApiActivity } from './logic/typings';
import './Activities.scss';

const Activities = ({ activities }: { activities: IApiActivity[] }) => {
  return (
    <div className="activities-container">
      <h2 className="activities-title">Activities</h2>

      {activities && activities.length > 0 && (
        <List className="activities-list">
          {activities.map(activity => (
            <ListItem key={activity.id} className="activity-item">
              <div className="activity-content">
                <span className="activity-title">{activity.title}</span>
                <span className="activity-date">{activity.dueDate}</span>
                <span
                  className={`activity-status ${
                    activity.completed ? 'completed' : 'pending'
                  }`}
                >
                  {activity.completed ? "Completed" : "Pending"}
                </span>
              </div>
            </ListItem>
          ))}
        </List>
      )}
    </div>
  );
};

export default Activities;
