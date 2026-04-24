def rob(houses):
    n=len(houses)
    max_robbery= max(cal_max_robbery(0,n-2,houses),cal_max_robbery(1,n-1,houses))
    return max_robbery


def cal_max_robbery(start,end,houses):
    p1=0
    p2=0
    curr=0
    n=len(houses)
    for i in range(start,end):
        curr= max(p2+houses[i],p1)
        p2=p1
        p1=curr

    return curr

houses = [2,3,2]
print(f"max amount {rob(houses)}")

