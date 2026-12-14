export interface User {
    id: string;
    username: string;
    displayName: string;
    avatarUrl: string;
    bio: string;
  }
  
  interface UserInfoProps {
    displayName: string;
    username: string;
    bio: string;
  }
  
  function UserInfo({ displayName, username, bio }: UserInfoProps) {
    return (
      <div>
        <strong>{displayName}</strong> <span>@{username}</span>
        <p>{bio}</p>
      </div>
    );
  }
  
  function UserActions() {
    return (
      <div>
        <button type="button">Suivre</button>
        <button type="button">Message</button>
      </div>
    );
  }
  
  interface UserCardProps {
    user: User;
  }
  
  export function UserCard({ user }: UserCardProps) {
    return (
      <article>
        <span aria-hidden="true">{user.displayName.slice(0, 1)}</span>
        <UserInfo displayName={user.displayName} username={user.username} bio={user.bio} />
        <UserActions />
      </article>
    );
  }