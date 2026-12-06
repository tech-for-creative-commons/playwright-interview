`Q41. Workers vs sharding?`
Workers give me parallelism within one machine.

Sharding distributes the test suite across multiple CI machines.
For example:

Machine 1 → Shard 1
Machine 2 → Shard 2
Machine 3 → Shard 3
Machine 4 → Shard 4
Each machine can also use multiple workers.

For a large regression suite, sharding can reduce overall CI execution time.


Q42. How do you merge reports from multiple shards?
Each shard can generate a blob report.

After all shards complete, a separate CI job collects those reports and merges them into a single HTML report.

The idea is:

Shard 1 → blob
Shard 2 → blob
Shard 3 → blob
Shard 4 → blob         
      ↓
Combined report
That gives the team one place to review the complete execution.