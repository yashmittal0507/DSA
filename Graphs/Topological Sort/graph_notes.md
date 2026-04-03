## Topological Sorting

- Topological sorting is a linear ordering of nodes of a DAG such that for every directed edge from node u to node v, u comes before v in the ordering.

- Example

![Topological sort representation](./topological_sorted_directed_acyclic_graph.png)

output in this case can be `[7,6,5,4,3,2,1,0]` or `[7,5,6,4,2,3,1,0]` or `[7,5,6,4,3,2,1,0]` etc.   

### What are the advantage of topological sorting?

- suppose we want to install some packages in some linear order, but there are some dependencies between the packages. for example, package A depends on package B, which means package B must be installed before package A. in this case, we can use topological sorting to find a linear ordering of packages such that all dependencies are satisfied.
