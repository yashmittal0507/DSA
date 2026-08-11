def ValidTree(n,edges):
    if len(edges)!=n-1:
        return False
    parent=n*[0]
    for i in range(0,n):
        parent[i]=i
    rank =n*[0]

    def findParent(node):
        if parent[node]!=node:
            parent[node]=findParent(parent[node])
        return parent[node]
    
    def union(u,v):
        rootX = findParent(u)
        rootY = findParent(v)
        if rootX == rootY:
            return False
        if rank[rootX]>rank[rootY]:
            parent[rootY]=rootX
        elif rank[rootX]<rank[rootY]:
            parent[rootX]=rootY
        else:
            rank[rootX]+=1
            parent[rootY]=rootX
        return True

    for [u,v] in edges:
        if not union(u,v):
            return False
    return True
        

