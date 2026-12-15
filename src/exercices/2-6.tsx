interface BadgeProps {
    count: number;
  }
  
  function Badge({ count }: BadgeProps) {
    return <span>🔔 {count}</span>;
  }
  
  export function Notifications({ count }: { count: number }) {
    return (
      <div>
        {count > 0 && <Badge count={count} />}
      </div>
    );
  }